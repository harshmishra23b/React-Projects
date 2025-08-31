import { useEffect } from "react";
import CurrentWeather from "../components/CurrentWeather";
import Error from "../components/Error";
import Forecast from "../components/Forecast";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import { useWeather } from "../contexts/WeatherContext";
import '../styles/home.css';

const Home = () => {
    const {
        weather,
        forecast,
        loading,
        error,
        getCurrentLocation,
        unit,
        toggleUnit
    } = useWeather();

    useEffect(() => {
        getCurrentLocation();
    }, []);

 return (
  <div className="content-wrapper">
    <div className="home-page">
      <SearchBar />
      
      {error && <Error message={error} />}
      
      {loading ? (
        <Loader />
      ) : (
        weather && (
          <>
            {/* Unit Toggle */}
            <div className="unit-toggle">
              <button onClick={toggleUnit}>
                Switch to {unit === 'metric' ? '°F' : '°C'}
              </button>
            </div>

            {/* Current Weather Card */}
            <div className="current-weather-card">
              <div className="weather-location">
                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>
                <p className="weather-date">
                  {new Date(weather.dt * 1000).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>

              <div className="weather-temp">
                <div className="temp-main">
                  {Math.round(weather.main.temp)}°
                  {unit === 'metric' ? 'C' : 'F'}
                </div>
                <div className="temp-description">
                  {weather.weather[0].description}
                </div>
              </div>

              {/* Weather Details Grid */}
              <div className="weather-details">
                <div className="weather-detail-card">
                  <div className="detail-label">Feels like</div>
                  <div className="detail-value">
                    {Math.round(weather.main.feels_like)}°
                    {unit === 'metric' ? 'C' : 'F'}
                  </div>
                </div>
                
                <div className="weather-detail-card">
                  <div className="detail-label">Humidity</div>
                  <div className="detail-value">{weather.main.humidity}%</div>
                </div>
                
                <div className="weather-detail-card">
                  <div className="detail-label">Wind</div>
                  <div className="detail-value">
                    {weather.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}
                  </div>
                </div>
                
                <div className="weather-detail-card">
                  <div className="detail-label">Pressure</div>
                  <div className="detail-value">{weather.main.pressure}hPa</div>
                </div>
              </div>
            </div>

            {/* Forecast Section */}
            <div className="forecast-section">
              <h3 className="section-title">5-Day Forecast</h3>
              <Forecast />
                             </div>
                             
          </>
        )
      )}
         </div>
          </div>

); 
}

export default Home;
