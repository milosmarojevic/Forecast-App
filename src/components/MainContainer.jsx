import { FaLocationDot } from "react-icons/fa6";
import { FaTemperatureQuarter } from "react-icons/fa6";
import { FaArrowUpLong } from "react-icons/fa6";
import { FaArrowDownLong } from "react-icons/fa6";
import { useAppContext } from "../App";
import { months } from "../data";
import { forecastDescriptionMap } from "../data";
import { forecastImagesMap } from "../data";

const MainContainer = () => {
  const { name, weather } = useAppContext();
  const current = weather.current;
  const currentUnits = weather.current_units;
  const daily = weather.daily;
  const dailyUnits = weather.daily_units;
  const currentDate = new Date().getDate();
  const currentMonth = new Date().getMonth();

  return (
    <div className="main-container container">
      <div className="location-basic-info">
        <div className="location-place">
          <FaLocationDot />
          <p>{name}</p>
        </div>
        <p className="location-date">
          Today, {currentDate} {months[currentMonth]}
        </p>
      </div>
      <div className="location-main-info">
        <div className="temparature-info">
          <p>
            {current.temperature_2m.toFixed(0)}
            <span>{currentUnits.temperature_2m}</span>
          </p>
          <span className="weather-description">
            {forecastDescriptionMap[current.weather_code]}
          </span>
        </div>
        <img
          src={forecastImagesMap[current.weather_code]}
          alt="Weather Icon"
          className="weather-icon"
        />
      </div>
      <div className="location-additional-info">
        <p className="feels-like-text">
          <FaTemperatureQuarter /> Feels like {current.apparent_temperature}{" "}
          {currentUnits.apparent_temperature}
        </p>
        <span>|</span>
        <span className="temparature temparature-high">
          <FaArrowUpLong />
          {daily.temperature_2m_max[0].toFixed(0)}{" "}
          {dailyUnits.temperature_2m_max}
        </span>
        <span className="temparature temparature-low">
          <FaArrowDownLong /> {daily.temperature_2m_min[0].toFixed(0)}{" "}
          {dailyUnits.temperature_2m_min}
        </span>
      </div>
    </div>
  );
};
export default MainContainer;
