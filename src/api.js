const BASE_URL = 'https://api.weatherapi.com/v1';
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '09b69481813c2ce18726e1edbb05607d';

const endpointMap = {
  current: 'current.json',
  forecast: 'forecast.json',
  historical: 'history.json',
  marine: 'marine.json',
  location: 'search.json',
};

export const buildUrl = (type, params = {}) => {
  const endpoint = endpointMap[type];
  const search = new URLSearchParams({ key: API_KEY, ...params });
  return `${BASE_URL}/${endpoint}?${search.toString()}`;
};

export const fetchWeather = async (type, params = {}) => {
  const response = await fetch(buildUrl(type, params));
  if (!response.ok) {
    const payload = await response.json();
    throw new Error(payload?.error?.message || 'Unable to reach weather service.');
  }
  return response.json();
};

export { BASE_URL, API_KEY };
