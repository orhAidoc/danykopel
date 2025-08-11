import './App.css';
import DicomFetcher from "./components/dicom-fetcher/DicomFetcher";
import {useEffect, useState} from "react";
import Spinner from "./components/spinner/Spinner";
import ErrorMessages from "./components/error-messages/ErrorMessages";
import DicomData from "./components/dicom-data/DicomData";

function App() {

    const [dicomData, setDicomData] = useState([]);
    const [errors, setErrors] = useState([]);
    const [showSpinner, setShowSpinner] = useState(false);

    function fetchMethod() {

    }

  return (
    <div className="App">
        <section className="app__url-box">
            <DicomFetcher method={fetchMethod} />
        </section>

        <section className="app__dicom-data">
            <DicomData data={dicomData} />
        </section>

        <section className="app__error-messages">
            <ErrorMessages errors={errors} />
      </section>

        { (showSpinner) ? <Spinner /> : null }
    </div>
  );
}

export default App;
