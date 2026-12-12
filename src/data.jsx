//API CALLS
//Geocoding: https://geocoding-api.open-meteo.com/v1/search?name=${SEARCH_INPUT}&count=5&language=en&format=json
//Open Meteo:  `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&daily=weather_code,temperature_2m_max,temperature_2m_min&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto&forecast_days=7`;

/*
=====
ICONS
=====
*/

import clear from "./images/clear.png";
import drizzle from "./images/drizzle.png";
import fog from "./images/fog.png";
import heavy_rain from "./images/heavy_rain.png";
import high_drizzle from "./images/high_drizzle.png";
import high_showers from "./images/high_showers.png";
import high_snow from "./images/high_snow.png";
import icy_drizzle from "./images/icy_drizzle.png";
import icy_fog from "./images/icy_fog.png";
import icy_rain from "./images/icy_rain.png";
import light_drizzle from "./images/light_drizzle.png";
import light_icy_drizzle from "./images/light_icy_drizzle.png";
import light_icy_rain from "./images/light_icy_rain.png";
import light_rain from "./images/light_rain.png";
import light_showers from "./images/light_showers.png";
import light_snow_showers from "./images/light_snow_showers.png";
import light_snow from "./images/light_snow.png";
import mostly_cloudy from "./images/mostly_cloudy_day.png";
import mostly_clear from "./images/mostly-clear.png";
import partly_cloudy from "./images/partly_cloudy.png";
import rain from "./images/rain.png";
import showers from "./images/showers.png";
import snow_grains from "./images/snow_grains.png";
import snow_showers from "./images/snow_showers.png";
import snow from "./images/snow.png";
import thunderstorm_hail from "./images/thunderstorm_hail.png";
import thunderstorm_light_hail from "./images/thunderstorm_light_hail.png";
import thunderstorm from "./images/thunderstorm.png";

export const forecastImagesMap = {
  0: clear,
  1: mostly_clear,
  2: partly_cloudy,
  3: mostly_cloudy,
  45: fog,
  48: icy_fog,
  51: light_drizzle,
  53: drizzle,
  55: high_drizzle,
  56: light_icy_drizzle,
  57: icy_drizzle,
  61: light_rain,
  63: rain,
  65: heavy_rain,
  66: light_icy_rain,
  67: icy_rain,
  71: light_snow,
  73: snow,
  75: high_snow,
  77: snow_grains,
  80: light_showers,
  81: showers,
  82: high_showers,
  85: light_snow_showers,
  86: snow_showers,
  95: thunderstorm,
  96: thunderstorm_light_hail,
  99: thunderstorm_hail,
};

export const forecastDescriptionMap = {
  0: "Clear",
  1: "Mostly Clear",
  2: "Partly Cloudy",
  3: "Mostly Cloudy",
  45: "Fog",
  48: "Icy Fog",
  51: "Light Drizzle",
  53: "Drizzle",
  55: "Heavy Drizzle",
  56: "Light Icy Drizzle",
  57: "Icy Drizzle",
  61: "Light Rain",
  63: "Rain",
  65: "Heavy Rain",
  66: "Light Icy Rain",
  67: "Icy Rain",
  71: "Light Snow",
  73: "Snow",
  75: "Heavy Snow",
  77: "Snow Grains",
  80: "Light Showers",
  81: "Showers",
  82: "Heavy Showers",
  85: "Light Snow Showers",
  86: "Snow Showers",
  95: "Thunderstorm",
  96: "Thunderstorm With Light Hail",
  99: "Thunderstorm With Hail",
};

/*
==========
MONTHS MAP
==========
*/

export const months = {
  0: "Jan",
  1: "Feb",
  2: "Mar",
  3: "Apr",
  4: "May",
  5: "Jun",
  6: "Jul",
  7: "Aug",
  8: "Sep",
  9: "Oct",
  10: "Nov",
  11: "Dec",
};

/*
========
DAYS MAP
========
*/

export const daysMap = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};
