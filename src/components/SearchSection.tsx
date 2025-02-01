interface SearchSectionProps {
  getWeatherDetails: (url: string) => void;
}

const SearchSection: React.FC<SearchSectionProps> = ({ getWeatherDetails }) => {
  const API_KEY: string = import.meta.env.VITE_API_KEY;
  const handleCitySearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const SearchInput = form.querySelector(".search-input") as HTMLInputElement;

    const API_URL = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${SearchInput.value}}`;

    await getWeatherDetails(API_URL); //fetch detalhes do local
  };
  return (
    <div className="search-section">
      <form action="#" className="search-form" onSubmit={handleCitySearch}>
        <span className="material-symbols-outlined">search</span>
        <input
          type="search"
          placeholder="Escolha a localizacao"
          className="search-input"
          required
        />
      </form>
      <button className="location-button">
        <span className="material-symbols-outlined">my_location</span>
      </button>
    </div>
  );
};

export default SearchSection;
