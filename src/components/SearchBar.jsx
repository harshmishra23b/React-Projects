import { useState } from "react";
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { useWeather } from '../contexts/WeatherContext';
import '../styles/components/SearchBar.css';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const { handleSearch, getCurrentLocation, error } = useWeather();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            handleSearch(query.trim());
            setQuery('');
        }
    };

    return (
        <div className="search-container">
            <form onSubmit={handleSubmit} className="search-bar">
                <div className="search-input-group">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search city.."
                        className="search-input"
            />
            <button type="submit" className="search-btn" aria-label="Search">
                <FiSearch></FiSearch>
            </button>

            <button
                type="button"
                        onClick={getCurrentLocation}
                        className="location-btn"
                aria-label = "Use current location"
            >
                <FiMapPin/>
                    </button>
                    </div>
            </form>
            {error && <div className="search-error">{error}</div> }
            </div>
    );
};
export default SearchBar;