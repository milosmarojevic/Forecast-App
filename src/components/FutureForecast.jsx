import { FaCalendarDays } from "react-icons/fa6";
import { daysMap } from "../data";
import { useAppContext } from "../App";
import { forecastImagesMap } from "../data";
import { months } from "../data";
import { nanoid } from "nanoid";

const FutureForecast = () => {
  const { weather } = useAppContext();
  const daily = weather.daily;

  return (
    <div className="forecast-container container">
      <div className="forecast-container-heading">
        <FaCalendarDays />
        <p>7-day forecast</p>
      </div>
      <div className="week-forecast-cards">
        {daily.time.map((item, i) => {
          const currentDay = new Date(daily.time[i]).getDay();
          const currentDate = new Date(daily.time[i]).getDate();
          const currentMonth = new Date(daily.time[i]).getMonth();
          return (
            <div
              style={{ "--delay": `${i * 0.15}s` }}
              key={nanoid()}
              className={
                i === 0 ? "current-day-card card" : "weekday-card card"
              }>
              <p className="weekday">{daysMap[currentDay]}</p>
              <p className="weekday-date">
                {currentDate} {months[currentMonth]}
              </p>
              <img
                style={{ width: "3rem" }}
                src={forecastImagesMap[daily.weather_code[i]]}
                alt="Weekday Forecast Icon"
                className="weekday-forecast-img"
              />
              <div className="weekday-extremes">
                <p className="weekday-highest">
                  {daily.temperature_2m_max[i].toFixed(0)}°
                </p>
                <p className="weekday-lowest">
                  {daily.temperature_2m_min[i].toFixed(0)}°
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default FutureForecast;
