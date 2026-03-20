import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [err, setErr] = useState("");

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "b49ef16766ebdeacd38e6fad0055d128";

  const getWeatherInfo = async () => {
    const res = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
    );

    const data = await res.json();

    if (data.cod !== 200) {
      throw new Error("City not found");
    }

    return {
      city: city,
      temp: data.main.temp,
      tempMin: data.main.temp_min,
      tempMax: data.main.temp_max,
      humidity: data.main.humidity,
      feelsLike: data.main.feels_like,
      weather: data.weather[0].description,
    };
  };

  const handleChange = (evt) => {
    setCity(evt.target.value);
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setErr("");

    try {
      let newInfo = await getWeatherInfo();

      if (newInfo) {
        updateInfo(newInfo);
        setCity("");
      }
    } catch (error) {
      setErr("City does not exist!");
    }
  };

  return (
    <div className="searchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="Enter City"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit" disabled={!city}>
          Search
        </Button>
      </form>

      {err && <p style={{ color: "red" }}>{err}</p>}
    </div>
  );
}

export default SearchBox;
