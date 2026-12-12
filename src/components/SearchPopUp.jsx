import { useState } from "react";
import { useAppContext } from "../App";
import formImg from "../images/form-image.png";

const SearchPopUp = () => {
  const [location, setLocation] = useState("");
  const { setWeather, setIsSearching, setIsLoading, setIsError, setName } =
    useAppContext();

  const handleForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setName(location);
    const getWeatherData = async () => {
      try {
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=5&language=en&format=json`,
        );
        if (!res.ok) {
          throw new Error("No matching coords.");
        }
        const data = await res.json();
        const latitude = data.results[0].latitude;
        const longitude = data.results[0].longitude;
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,uv_index&timezone=auto&forecast_days=7`,
        );
        if (!response.ok) {
          throw new Error("Could not find the searched city/state.");
        }
        const weatherInfo = await response.json();
        setWeather(weatherInfo);
      } catch (error) {
        console.log(error);
        setIsError(true);
      }
      setIsSearching(false);
      setIsLoading(false);
    };

    getWeatherData();
    setLocation("");
  };

  return (
    <>
      <div className="search-container container pop-up">
        <form className="search-form" onSubmit={handleForm}>
          <input
            className="input-field"
            type="text"
            value={location}
            name="location-name"
            placeholder="Search for a city/state"
            onChange={(e) => {
              setLocation(e.target.value.toLowerCase());
            }}
          />
          <button type="submit" className="form-btn">
            search
          </button>
        </form>
        <img src={formImg} alt="Sun and clouds" className="pop-up-img" />
      </div>
      <div className="overlay"></div>
    </>
  );
};
export default SearchPopUp;
