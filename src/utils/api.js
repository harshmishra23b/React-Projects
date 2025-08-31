import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Create configured axios instance
const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric' // Default, can be overridden
  },
  timeout: 5000
});

/**
 * Get current weather data
 * @param {Object} params - { q: cityName } or { lat, lon }
 * @param {string} units - 'metric' or 'imperial'
 * @returns {Promise} Axios response
 */
export const getCurrentWeather = async (params, units = 'metric') => {
  try {
    return await weatherApi.get('/weather', {
      params: { ...params, units }
    });
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch current weather');
  }
};

/**
 * Get 5-day weather forecast
 * @param {Object} params - { lat, lon } coordinates
 * @param {string} units - 'metric' or 'imperial'
 * @returns {Promise} Axios response
 */
export const getForecast = async (params, units = 'metric') => {
  try {
    return await weatherApi.get('/forecast', {
      params: { ...params, units }
    });
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch forecast');
  }
};

/**
 * Get weather data by city name list (for favorites)
 * @param {string[]} cities - Array of city names
 * @param {string} units - 'metric' or 'imperial'
 * @returns {Promise} Array of weather data
 */
export const getWeatherForCities = async (cities, units = 'metric') => {
  try {
    const requests = cities.map(city => 
      weatherApi.get('/weather', {
        params: { q: city, units }
      })
    );
    return await Promise.all(requests);
  } catch (error) {
    throw new Error('Failed to fetch weather for multiple cities');
  }
};