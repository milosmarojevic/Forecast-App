import MainContainer from "./MainContainer";
import SearchAgain from "./SearchAgain";
import SideContainer from "./SideContainer";

const LocationWeather = () => {
  return (
    <div className="location-container">
      <MainContainer />
      <SideContainer />
      <SearchAgain />
    </div>
  );
};
export default LocationWeather;
