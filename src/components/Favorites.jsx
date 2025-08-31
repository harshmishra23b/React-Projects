import { useWeather } from '../contexts/WeatherContext'
import { useNavigate } from 'react-router-dom'

const Favorites = () => {
  const { favorites, removeFavorite, handleSearch } = useWeather();
  const navigate = useNavigate();

  const handleFavoriteClick = (city) => {
    handleSearch(city);
    navigate('/');
  };

  return (
    <div className="favorite-page p-4">
      <h2 className="text-2xl font-bold mb-4">Favorite Locations</h2>
      {favorites.length === 0 ? (
        <p className="empty-message text-center text-gray-500">No favorites saved</p>
      ) : (
        <div className="favorites-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((fav) => (
            <div key={fav.city} className="favorite-item flex justify-between items-center p-4 rounded-lg shadow-md bg-gray-200 dark:bg-gray-700 transition-colors cursor-pointer">
              <div className="favorite-content" onClick={() => handleFavoriteClick(fav.city)}>
                <h3 className="text-xl font-semibold">{fav.city}</h3>
              </div>
              <button
                className="remove-btn text-red-500 hover:text-red-700 transition-colors text-2xl font-bold"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFavorite(fav.city);
                }}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Favorites