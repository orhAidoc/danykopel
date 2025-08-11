export default function DicomData({data = []}) {

    return (
        <div className="dicom-data">
            {data.map((item, index) => (
                <div key={index} className="dicom-data__item">
                    <h3>DICOM Data</h3>
                    <ul>
                        <li><strong>Patient Name:</strong> {item.PatientName}</li>
                        <li><strong>Patient ID:</strong> {item.PatientID}</li>
                        <li><strong>Study Description:</strong> {item.StudyDescription}</li>
                        <li><strong>Modality:</strong> {item.Modality}</li>
                        <li><strong>Study Date:</strong> {item.StudyDate}</li>
                        <li><strong>Series Description:</strong> {item.SeriesDescription}</li>
                        <li><strong>Body Part:</strong> {item.BodyPart}</li>
                    </ul>
                </div>
            ))}
        </div>
    );
}