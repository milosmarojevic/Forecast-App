import { RiFindReplaceFill } from "react-icons/ri";
import { useAppContext } from "../App";

const SearchAgain = () => {
  const { setWeather, setIsSearching, setIsLoading, setIsError } =
    useAppContext();

  const handleClick = () => {
    setWeather(null);
    setIsSearching(true);
    setIsLoading(false);
    setIsError(false);
  };

  return (
    <button className="search-again-btn" onClick={handleClick}>
      <RiFindReplaceFill /> Search Again
    </button>
  );
};
export default SearchAgain;
