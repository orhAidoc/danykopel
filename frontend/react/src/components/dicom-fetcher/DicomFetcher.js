export default function DicomFetcher({method}) {
    return (
        <>
            <input type="text" className="dicom-fetcher" placeholder="Enter S3 URL" />
            <button onClick={method}>Send</button>
        </>
    )
}
