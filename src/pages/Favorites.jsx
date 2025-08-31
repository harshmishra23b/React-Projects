import { useNavigate } from 'react-router-dom';
import { useWeather } from '../contexts/WeatherContext';

const Favorites = () => {
    const { favorites, removeFavorite, handleSearch } = useWeather();
    const navigate = useNavigate();

    const handleFavoriteClick = (city) => {
        handleSearch(city);
        navigate('/');
    };

    return (
        
            <div className='favorite-page'>
                <h2>Favorite Locations</h2>
                {favorites.length === 0 ? (
                    <p className='empty-message'>No favorites saved</p>
                ) : (
                        <div
                            className='favorites-list'
                        >
                            {
                                favorites.map((fav) => {
                                    <div key={fav.city} className='favorite-item'>
                                        <div
                                            className='favorite-content'
                                            onClick={()=>handleFavoriteClick(fav.city)}
                                        >
                                            <h3>{fav.city},{fav.country}</h3>
                                            {fav.weather && (
                                                <div className='favorite-weather'>
                                                    <span>{Math.round(fav.weather.main.temp)}</span>
                                                     <img 
                        src={`https://openweathermap.org/img/wn/${fav.weather.weather[0].icon}.png`} 
                        alt={fav.weather.weather[0].description}
                      />
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            className='remove-btn'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeFavorite(fav.city);
                                            }}
                                        > ×</button>
                                    </div>
                                })
                            }
                        </div>
                )}
            </div>
        
    )
}

export default Favorites;