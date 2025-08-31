import { motion } from 'framer-motion';
import { useWeather } from '../contexts/WeatherContext';
import WeatherIcon from './WeatherIcon';

const CurrentWeather = () => {
    const { weather, unit, addFavorite, location, favorites, loading } = useWeather();

    if (loading) return <div className='loader'>Loading..</div>;
    if (!weather) return null;

    const isFavorite = favorites.some(fav => fav.city === location.city);
    const tempUnit = unit === 'metric' ? '°C' : '°F';
    const windUnit = unit === 'metric' ? 'm/s' : 'mph';


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='current-weather'
        >
            <div className='location'>
                <h2>
                    {weather.name},{weather.sys.country}
                    <button
                        onClick={addFavorite}
                        disabled={isFavorite}
                        className={isFavorite ? 'favorite active' : 'favorite'}
                        aria-label = {isFavorite?'Remove from favorites':'Add to favorites'}
                    >
                        {isFavorite ? '★' : '☆'}
                    </button>
                </h2>
                <p>{new Date(weather.dt * 1000).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                })}</p>
            </div>

            <div className='weather-main'>
                <div className='temperature'>
                    <WeatherIcon code={weather.weather[0].icon}></WeatherIcon>
                    <h1>{Math.round(weather.main.temp)}{ tempUnit}</h1>
                </div>
            </div>
            <div className='details'>
                <p className='description'>
                    {weather.weather[0].description}
                </p>
                <p>Feels like: {Math.round(weather.main.feels_like)}{tempUnit}</p>
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind: {weather.wind.speed}{windUnit}</p>
                <p>Pressure: { weather.main.pressure}hPa</p>
            </div>
        </motion.div>
    );
};

export default CurrentWeather;