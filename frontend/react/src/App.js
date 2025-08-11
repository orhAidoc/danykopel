import './App.css';
import DicomFetcher from "./components/dicom-fetcher/DicomFetcher";

function App() {
  function createMetaDataArea() {
    return (
        <section className="app__dicom-metadata"></section>
    );
  }

  function createSpinner() {
    return (
        <section className="app__dicom-metadata"></section>
    );
  }

  return (
    <div className="App">
        <section className="app__url-box">
            <DicomFetcher />
        </section>

      <section className="app__error-messages">

      </section>
    </div>
  );
}

export default App;
