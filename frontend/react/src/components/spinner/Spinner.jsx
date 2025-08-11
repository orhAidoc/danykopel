import spinnerAnim from '../../assets/images/spinner-anim.gif'

export default function Spinner() {

    return (
        <div className="spinner">
            <img src={spinnerAnim} alt= {spinnerAnim} />
        </div>
    );
}