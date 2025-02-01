export type CurrentWeatherOutput = {
  temperature: string | number;
  description: string;
};

const CurrentWeather: React.FC<CurrentWeatherOutput> = ({
  temperature,
  description,
}) => {
  return (
    <div className="weather-section">
      <div className="current-weather">
        <img src="icons/clouds.svg" className="weather-icon" />
        <h2 className="temperatura">
          {temperature} <span>°C</span>
        </h2>
        <p className="description">{description}</p>
      </div>
    </div>
  );
};

export default CurrentWeather;
