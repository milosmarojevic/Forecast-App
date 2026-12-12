import errorImage from "../images/error.png";
import SearchAgain from "./SearchAgain";

const ErrorPopUp = () => {
  return (
    <>
      <div className="error-container container pop-up">
        <p className="pop-up-message error-message">
          Something went wrong! Could not find the searched city/state.
        </p>
        <img src={errorImage} alt="Error Image" className="pop-up-img" />
      </div>
      <SearchAgain />
    </>
  );
};
export default ErrorPopUp;
