import { useState } from "react";
import SearchSection from "./components/SearchSection";
import CurrentWeather from "./components/CurrentWeather";
import HoraClima from "./components/HoraClima";
const App = () => {
  const [currentWeather, setCurrentWeather] = useState({});

  //Fetches weather details based on the API URL
  const getWeatherDetails = async (API_URL: string) => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      const temperature = data.current.temp_c;
      const description = data.current.condition.text;

      setCurrentWeather({ temperature, description });

      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      {/*Search section */}
      <SearchSection getWeatherDetails={getWeatherDetails} />
      {/*Weather section */}
      <div className="weather-section">
        <CurrentWeather currentWeather={currentWeather} />

        {/*Clima a cada hora lista */}
        <div className="clima-hora">
          <ul className="lista-clima">
            <HoraClima />
            <HoraClima />
            <HoraClima />
            <HoraClima />
            <HoraClima />
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
