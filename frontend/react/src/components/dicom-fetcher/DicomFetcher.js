import { useState } from 'react';
import './DicomFetcher.css';

export default function DicomFetcher({method}) {
    const [url, setUrl] = useState('');
    const [isValid, setIsValid] = useState(true);

    const validateS3Url = (inputUrl) => {
        // Check if it's a valid S3 URL format
        const s3Pattern = /^s3:\/\/[a-zA-Z0-9.\-_]{3,63}\/.*$/;
        // Also allow https URLs to S3 endpoints
        const s3HttpsPattern = /^https:\/\/[a-zA-Z0-9.\-_]{3,63}\.s3\.[a-zA-Z0-9\-]+\.amazonaws\.com\/.+/;
        
        return s3Pattern.test(inputUrl) || s3HttpsPattern.test(inputUrl);
    };

    const handleUrlChange = (e) => {
        const inputUrl = e.target.value;
        setUrl(inputUrl);
        setIsValid(validateS3Url(inputUrl) || inputUrl === ''); // Empty input is considered valid
    };

    const handleSubmit = () => {
        if (!url) {
            setIsValid(false);
            return;
        }
        if (validateS3Url(url)) {
            method();
        } else {
            setIsValid(false);
        }
    };

    return (
        <div className="dicom-fetcher">
            <input 
                type="text" 
                className={`dicom-fetcher__input ${!isValid ? 'invalid' : ''}`}
                placeholder="Enter S3 URL (s3://bucket-name/path or https://bucket.s3.region.amazonaws.com/path)" 
                value={url}
                onChange={handleUrlChange}
            />
            {!isValid && <div className="dicom-fetcher__error-message">Please enter a valid S3 URL</div>}
            <button className="dicom-fetcher__button" onClick={handleSubmit}>Send</button>
        </div>
    );
}
