import './ErrorMEssages.css'

export default function ErrorMessages({errors = []}) {
    return (
        <ul className="error-messages">
            {errors.map((error, index) => (<li key={index} className="error-messages__error">{error}</li>))}
        </ul>
    );
}