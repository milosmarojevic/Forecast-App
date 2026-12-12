import "./App.css";
import "./queries.css";
import ErrorPopUp from "./components/ErrorPopUp";
import FutureForecast from "./components/FutureForecast";
import LoadingPopUp from "./components/LoadingPopUp";
import LocationWeather from "./components/LocationWeather";
import SearchPopUp from "./components/SearchPopUp";

import { useState } from "react";
import { createContext, useContext } from "react";

export const AppContext = createContext();
export const useAppContext = () => {
  return useContext(AppContext);
};

const App = () => {
  const [weather, setWeather] = useState(null);
  const [name, setName] = useState("");
  const [isSearching, setIsSearching] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <AppContext.Provider
      value={{
        setName,
        setWeather,
        setIsSearching,
        setIsLoading,
        setIsError,
        name,
        weather,
      }}>
      <div className="app-container">
        {weather && (
          <>
            <LocationWeather />
            <FutureForecast />
          </>
        )}
        {isSearching && <SearchPopUp />}
        {isLoading && <LoadingPopUp />}
        {isError && <ErrorPopUp />}
      </div>
    </AppContext.Provider>
  );
};
export default App;
