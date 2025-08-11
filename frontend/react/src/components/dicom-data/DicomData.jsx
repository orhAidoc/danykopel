export default function DicomData({data = []}) {

    return (
        <div className="dicom-data">
            <ul>
                {data.map((error, index) => (<li key={index} className="error-messages__error">{error}</li>))}
            </ul>
        </div>
    );
}