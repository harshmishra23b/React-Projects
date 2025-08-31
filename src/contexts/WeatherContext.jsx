import { createContext, useState, useContext, useEffect } from 'react';

import axios from 'axios';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [unit, setUnit] = useState(
        localStorage.getItem('unit') || 'metric'
    );
    const [theme, setTheme] = useState(
        localStorage.getItem('theme') || 'light'
    );
    const [location, setLocation] = useState(
        JSON.parse(localStorage.getItem('location')) || { city: 'London' }
    );
    const [favorites, setFavorites] = useState(
        JSON.parse(localStorage.getItem('favorites')) || []
    );

    const API_KEY = 'b25082c7347fa21378a3b4cf6e7aa251';
  
    const BASE_URL = 'https://api.openweathermap.org/data/2.5';

    const GEO_URL = 'https://api.openweathermap.org/geo/1.0';
    
    const fetchWeatherData = async (lat, lon, city) => {
        setLoading(true);
        setError(null);

        try {
            let url;
            if (city) {
                url = `${BASE_URL}/weather?q=${city}&units=${unit}&appid=${API_KEY}`;
            } else {
                url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`;
            }

            const [weatherRes, forecastRes] = await Promise.all([
                axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`),
                axios.get(`${BASE_URL}/forecast?lat=${lat || weatherRes.data.coord.lat}&lon=${lon || weatherRes.data.coord.lon}&units=${unit}&appid=${API_KEY}`)
            ]);

            setWeather(weatherRes.data);
            setForecast(forecastRes.data);

            const newLocation = {
                city: weatherRes.data.name,
                country: weatherRes.data.sys.country,
                lat: weatherRes.data.coord.lat,
                lon: weatherRes.data.coord.lon
            };
            setLocation(newLocation);
            localStorage.setItem('location', JSON.stringify(newLocation));
        } catch (err) {
            if (err.response?.status === 401) {
                setError('Invalid API Key. Please check your OpenweatherMap API key');
            } else if(err.response?.status === 404){
                setError('City not found. Please check the city name');
            } else {
                setError(err.response?.data?.message || 'Failed to fetch weather data. Check your API Key and connection');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);
        if (!API_KEY) {
            setError('API key is missing. Please add');
            setLoading(false);
            return;
        }

          if (!city ||  typeof city !== 'string') {
            setError('Please enter a valid city name.');
            setLoading(false);
            return;
            }

        try {
            const geoRes = await axios.get(`${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`);
            const geoData = geoRes.data;

            if (geoData && geoData.length > 0) {
                const { lat, lon } = geoData[0];
                await fetchWeatherData(lat, lon);
            } else {
                setError('City not found');
                setLoading(false);
            }
        } catch (err) {
            if (err.response?.status === 401) {
                setError('Invalid API Key. Please check your OpenweatherMap API key');
            } else {
                setError(err.response?.data?.message || 'Failed to find city. Check your API Key and connection');
            }
            setLoading(false);
        }
      
};
    const getCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeatherData(position.coords.latitude, position.coords.longitude);
                },
                (err) => {
                    setError('Geolocation error: ' + err.message);
                    fetchWeatherData(null, null, 'London');
                }
            );
        } else {
            setError('Geolocation not supported');
            fetchWeatherData(null, null, 'London');
        }
    };

    const toggleUnit = () => {
        const newUnit = unit === 'metric' ? 'imperial' : 'metric';
        setUnit(newUnit);
        localStorage.setItem('unit', newUnit);
    };

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const addFavorites = () => {
        if (!favorites.some(fav => fav.city === location.city)) {
            const newFavorites = [...favorites, location];
            setFavorites(newFavorites);
            localStorage.setItem('favorites', JSON.stringify(newFavorites));
        }
    };

    const removeFavorites = (city) => {
        const newFavorites = favorites.filter(fav => fav.city != city);
        setFavorites(newFavorites);
        localStorage.setItem('favorites', JSON.stringify(newFavorites));
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);

        if (location.lat && location.lon) {
            fetchWeatherData(location.lat, location.lon);
        } else {
            fetchWeatherData(null, null, location.city);
        }
    }, [unit]);

    const value = {
        weather,
        forecast,
        loading,
        error,
        unit,
        theme,
        location,
        favorites,
        handleSearch,
        getCurrentLocation,
        toggleUnit,
        toggleTheme,
        addFavorites,
        removeFavorites
    };

    return (
        <WeatherContext.Provider value={value}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => {
    const context = useContext(WeatherContext);
    if (!context) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }
    return context;
};