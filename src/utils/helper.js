/**
 * Format temperature with unit
 * @param {number} temp - Temperature value
 * @param {string} unit - 'metric' or 'imperial'
 * @returns {string} Formatted temperature (e.g. "25°C")
 */
export const formatTemperature = (temp, unit) => {
  if (temp == null) return 'N/A';
  const rounded = Math.round(temp);
  return unit === 'metric' ? `${rounded}°C` : `${rounded}°F`;
};

/**
 * Format date for display
 * @param {number} timestamp - Unix timestamp
 * @param {Object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date string
 */
export const formatDate = (timestamp, options = { 
  weekday: 'long', 
  month: 'long', 
  day: 'numeric' 
}) => {
  return new Date(timestamp * 1000).toLocaleDateString('en-US', options);
};

/**
 * Get weather icon URL
 * @param {string} iconCode - Weather icon code from API
 * @param {number} size - Icon size (1x = 50px, 2x = 100px, etc.)
 * @returns {string} Icon URL
 */
export const getWeatherIcon = (iconCode, size = 2) => {
  return `https://openweathermap.org/img/wn/${iconCode}@${size}x.png`;
};

/**
 * Convert wind speed to appropriate units
 * @param {number} speed - Wind speed
 * @param {string} unit - 'metric' or 'imperial'
 * @returns {string} Formatted wind speed with units
 */
export const formatWindSpeed = (speed, unit) => {
  if (speed == null) return 'N/A';
  const rounded = Math.round(speed);
  return unit === 'metric' ? `${rounded} m/s` : `${rounded} mph`;
};

/**
 * Capitalize first letter of each word
 * @param {string} str - Input string
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

/**
 * Get theme-specific background style based on weather condition
 * @param {string} condition - Weather condition (e.g. 'clear', 'rain')
 * @param {string} theme - 'light' or 'dark'
 * @returns {Object} CSS background properties
 */
export const getWeatherBackground = (condition, theme) => {
  const baseColor = theme === 'dark' ? '#121212' : '#f8f9fa';
  const conditions = {
    clear: `linear-gradient(135deg, ${baseColor}, #3a86ff)`,
    clouds: `linear-gradient(135deg, ${baseColor}, #6c757d)`,
    rain: `linear-gradient(135deg, ${baseColor}, #17a2b8)`,
    snow: `linear-gradient(135deg, ${baseColor}, #adb5bd)`,
    thunderstorm: `linear-gradient(135deg, ${baseColor}, #8338ec)`,
    default: baseColor
  };

  return {
    background: conditions[condition.toLowerCase()] || conditions.default,
    backgroundAttachment: 'fixed',
    backgroundSize: 'cover'
  };
};