from flask import Flask, request, jsonify
from dicom_parser import DicomParser
from dotenv import load_dotenv
import os
import boto3

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')

# Configure AWS client
aws_session = boto3.Session(
    aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'),
    aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'),
    aws_session_token=os.getenv('AWS_SESSION_TOKEN'),
    region_name=os.getenv('REGION')
)

# Create S3 client
s3_client = aws_session.client('s3')

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    
    file = request.files['file']
    bucket_name = os.getenv('S3_BUCKET_NAME')
    
    if file:
        try:
            # Upload the file to S3
            s3_client.upload_fileobj(
                file,
                bucket_name,
                file.filename
            )
            return jsonify({
                "message": "File uploaded successfully",
                "filename": file.filename
            }), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

@app.route('/files', methods=['GET'])
def list_files():
    try:
        bucket_name = os.getenv('S3_BUCKET_NAME')
        response = s3_client.list_objects_v2(Bucket=bucket_name)
        
        files = []
        if 'Contents' in response:
            for obj in response['Contents']:
                files.append({
                    'name': obj['Key'],
                    'size': obj['Size'],
                    'last_modified': obj['LastModified'].isoformat()
                })
        
        return jsonify({"files": files}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/download/<filename>', methods=['GET'])
def download_file(filename):
    try:
        bucket_name = os.getenv('S3_BUCKET_NAME')
        file = s3_client.get_object(Bucket=bucket_name, Key=filename)
        return file['Body'].read(), 200, {
            'Content-Type': file['ContentType'],
            'Content-Disposition': f'attachment; filename={filename}'
        }
    except s3_client.exceptions.NoSuchKey:
        return jsonify({"error": "File not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/dicom-metadata', methods=['POST'])
def get_dicom_metadata():
    try:
        bucket_name = os.getenv('S3_BUCKET_NAME')
        if not bucket_name:
            return jsonify({
                "success": False,
                "error": "S3_BUCKET_NAME not configured"
            }), 500

        print(f"Fetching DICOM files from bucket: {bucket_name}")
        
        # List all objects in the bucket
        response = s3_client.list_objects_v2(Bucket=bucket_name)
        
        if 'Contents' not in response:
            return jsonify({
                "success": True,
                "data": [],
                "message": "No files found in bucket"
            }), 200
            
        print(f"Found {len(response['Contents'])} files in bucket")
        
        dicom_files = []
        for obj in response['Contents']:
                if obj['Key'].lower().endswith('.dcm'):
                    print(f"Processing DICOM file: {obj['Key']}")
                    try:
                        # Download DICOM file to temporary location
                        temp_path = f"/tmp/{obj['Key']}"
                        os.makedirs(os.path.dirname(temp_path), exist_ok=True)
                        
                        s3_client.download_file(
                            bucket_name,
                            obj['Key'],
                            temp_path
                        )
                        print(f"Downloaded file to: {temp_path}")
                        
                        # Parse DICOM metadata
                        metadata = DicomParser.parse_metadata(temp_path)
                        print(f"Extracted metadata: {metadata}")
                        
                        # Add to results
                        dicom_files.append({
                            "filename": obj['Key'],
                            "metadata": metadata,
                            "size": obj['Size'],
                            "last_modified": obj['LastModified'].isoformat()
                        })
                    except Exception as file_error:
                        print(f"Error processing file {obj['Key']}: {str(file_error)}")
                        # Continue with next file instead of failing completely
                        continue
                    
                    # Clean up temporary file
                    os.remove(temp_path)
        
        return jsonify({
            "success": True,
            "data": dicom_files
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"message": "The server is running"}), 200

if __name__ == '__main__':
    app.run(debug=True)
