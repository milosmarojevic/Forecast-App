import { useAppContext } from "../App";
import { MdOutlineWaterDrop } from "react-icons/md";
import { FaWind } from "react-icons/fa6";
import { IoSpeedometer } from "react-icons/io5";
import { IoSunnySharp } from "react-icons/io5";
import { nanoid } from "nanoid";

const SideContainer = () => {
  const { weather } = useAppContext();
  const current = weather.current;
  const currentUnits = weather.current_units;
  const additionalData = [
    {
      id: nanoid(),
      icon: <MdOutlineWaterDrop />,
      amount: current.relative_humidity_2m,
      unit: currentUnits.relative_humidity_2m,
      description: "Humidity",
    },
    {
      id: nanoid(),
      icon: <FaWind />,
      amount: current.wind_speed_10m,
      unit: currentUnits.wind_speed_10m,
      description: "Wind",
    },
    {
      id: nanoid(),
      icon: <IoSpeedometer />,
      amount: current.pressure_msl.toFixed(0),
      unit: currentUnits.pressure_msl,
      description: "Pressure",
    },
    {
      id: nanoid(),
      icon: <IoSunnySharp />,
      amount: current.uv_index,
      unit: currentUnits.uv_index,
      description: "UV Index",
    },
  ];

  return (
    <div className="side-container container">
      {additionalData.map((card) => {
        const { id, icon, amount, unit, description } = card;
        return (
          <div className="card" key={id}>
            {icon}
            <p className="amount-text">
              {amount} {unit}
            </p>
            <p className="description-text">{description}</p>
          </div>
        );
      })}
    </div>
  );
};
export default SideContainer;
