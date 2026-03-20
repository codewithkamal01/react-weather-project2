import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "kolkata",
    feelsLike: 30.2,
    temp: 32.03,
    tempMin: 29.01,
    tempMax: 33.09,
    humidity: 47,
    weather: "haze",
  });

  let updateInfo =(newInfo)=>{
    setWeatherInfo(newInfo);
  }

  return (
    <div>
      <h1 style={{textAlign:"center"}}>Weather App</h1>
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox info={weatherInfo} />
    </div>
  );
}

export default WeatherApp;
