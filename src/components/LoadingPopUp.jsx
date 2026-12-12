import loadSpinner from "../images/spinner.png";

const LoadingPopUp = () => {
  return (
    <div className="pop-up loading-container container">
      <p className="pop-up-message">Loading...</p>
      <img
        src={loadSpinner}
        alt="Loading Spinner"
        className="pop-up-img loading-spinner-img"
      />
    </div>
  );
};
export default LoadingPopUp;
