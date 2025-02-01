import { useState } from "react";
import SearchSection from "./components/SearchSection";
import CurrentWeather from "./components/CurrentWeather"; // Corrigido

import { CurrentWeatherOutput } from "./components/CurrentWeather"; // Certifique-se de importar o tipo

const App = () => {
  const [currentWeather, setCurrentWeather] =
    useState<CurrentWeatherOutput | null>(null);

  // Fetches weather details based on the API URL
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
      {/* Search section */}
      <SearchSection getWeatherDetails={getWeatherDetails} />
      {/* Weather section */}
      <div className="weather-section">
        {currentWeather && <CurrentWeather {...currentWeather} />}
      </div>
    </div>
  );
};

export default App;
