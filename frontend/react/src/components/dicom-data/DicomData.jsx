import './DicomData.css';

export default function DicomData({data = []}) {

    return (
        <div className="dicom-data">
            {data.map((item, index) => (
                <div key={index} className="dicom-data__body">
                    <h3>DICOM Data</h3>
                    <ul className="dicom-data__list">
                        <li className="dicom-data__item"><strong>Patient Name:</strong> {item.PatientName}</li>
                        <li className="dicom-data__item"><strong>Patient ID:</strong> {item.PatientID}</li>
                        <li className="dicom-data__item"><strong>Study Description:</strong> {item.StudyDescription}</li>
                        <li className="dicom-data__item"><strong>Modality:</strong> {item.Modality}</li>
                        <li className="dicom-data__item"><strong>Study Date:</strong> {item.StudyDate}</li>
                        <li className="dicom-data__item"><strong>Series Description:</strong> {item.SeriesDescription}</li>
                        <li className="dicom-data__item"><strong>Body Part:</strong> {item.BodyPart}</li>
                    </ul>
                </div>
            ))}
        </div>
    );
}