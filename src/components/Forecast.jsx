import { useWeather } from '../contexts/WeatherContext';
import WeatherIcon from './WeatherIcon';
import '../styles/components/forecast.css';

const Forecast = () => {
    const { forecast, unit } = useWeather();
    if (!forecast) return null;

    const tempUnit = unit === 'metric' ? 'C' : 'F'
    
    const dailyForecast = forecast.list.reduce((acc, item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString()
        if (!acc[date]) {
            acc[date] = item
        }
        return acc
    }, {})

    return (
        <div className='forecast'>
            <h3>5-Day Forecast</h3>
            <div className='forecast-cards'>
                {Object.entries(dailyForecast).slice(0, 5).map(([date, day]) => (
                    <div key={date} className='forecast-card'>
                        <p>{new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                        <WeatherIcon code={day.weather[0].icon} small />
                        <p>
                            {Math.round(day.main.temp_max)}{tempUnit} / {Math.round(day.main.temp_min)}{tempUnit}
                        </p>
                    </div>
                ))}
            </div>
            
        </div>
    )
}
export default Forecast