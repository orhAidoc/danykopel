import './App.css';
import DicomFetcher from "./components/dicom-fetcher/DicomFetcher";
import {useState} from "react";
import Spinner from "./components/spinner/Spinner";
import ErrorMessages from "./components/error-messages/ErrorMessages";
import DicomData from "./components/dicom-data/DicomData";

function App() {

    const [dicomData, setDicomData] = useState([]);
    const [errors, setErrors] = useState([]);
    const [showSpinner, setShowSpinner] = useState(false);

    function fetchMethod() {
        setShowSpinner(true);
        setErrors([]);
        
        return fetch('http://localhost:4000/dicomdata', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({}) // Adding empty body for POST request
        }).then(async response => {
                console.log('Response status:', response.status);
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Error response:', errorText);
                    throw new Error(`Failed to fetch DICOM data: ${response.status} ${response.statusText}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('Received DICOM data:', data);
                setDicomData([data]); // Wrapping in array since the state expects an array
                setShowSpinner(false);
            })
            .catch(error => {
                console.error('Fetch error:', error);
                setErrors([error.message]);
                setShowSpinner(false);
            });
        
        return fetch('http://localhost:4000/dicomdata', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({}) // Adding empty body for POST request
        }).then(async response => {
                console.log('Response status:', response.status);
                if (!response.ok) {
                    const errorText = await response.text();
                    console.error('Error response:', errorText);
                    throw new Error(`Failed to fetch DICOM data: ${response.status} ${response.statusText}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('Received DICOM data:', data);
                setDicomData([data]); // Wrapping in array since the state expects an array
                setShowSpinner(false);
            })
            .catch(error => {
                console.error('Fetch error:', error);
                setErrors([error.message]);
                setShowSpinner(false);
            });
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
