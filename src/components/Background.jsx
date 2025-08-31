import { useWeather } from "../contexts/WeatherContext";
import '../styles/components/Background.css';

const Background = () => {
    const { weather, theme } = useWeather();

    const getWeatherType = () => {
        if (!weather) return 'default';
        const main = weather.weather[0].main.toLowerCase();
        return main;
    };

    const weatherType = getWeatherType();

    return (
        <div className={`weather-background ${weatherType}`}>
            <video
                autoPlay
                muted
                loop
                playsInline
                className="background-video"
            >
                <source src="/videos/weather-background.mp4" type="video/mp4" />
                <source src="/videos/weather-background.webm" type="video/webm" />
            </video>

            <img
                src={`/images/backgrounds/${weatherType}.jpg`}
                alt={`${weatherType} weather background`}
                className="background-image"
            ></img>
            <div className="background-overlay"></div>
        </div>
    );


};
export default Background;

