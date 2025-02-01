const CurrentWeather = ({ currentWeather }) => {
  return (
    <div className="weather-section">
      <div className="current-weather">
        <img src="icons/clouds.svg" className="weather-icon" />
        <h2 className="temperatura">
          {currentWeather.temperature} <span>°C</span>
        </h2>
        <p className="description">{currentWeather.description}</p>
      </div>
    </div>
  );
};

export default CurrentWeather;
