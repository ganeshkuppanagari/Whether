import { useMemo, useState } from 'react';
import { BASE_URL, fetchWeather } from './api';

const modules = [
  { key: 'current', label: 'Current' },
  { key: 'forecast', label: 'Forecast' },
  { key: 'historical', label: 'Historical' },
  { key: 'marine', label: 'Marine' },
  { key: 'location', label: 'Location' },
];

const today = new Date().toISOString().slice(0, 10);

const defaultFilters = {
  current: { aqi: 'yes' },
  forecast: { days: '3', alerts: 'yes' },
  historical: { dt: today },
  marine: { dt: today, tides: 'yes' },
  location: {},
};

function App() {
  const [query, setQuery] = useState('Singapore');
  const [module, setModule] = useState('current');
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [payload, setPayload] = useState(null);

  const moduleFilters = useMemo(() => filters[module] || {}, [filters, module]);

  const updateFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [module]: { ...prev[module], [name]: value },
    }));
  };

  const executeSearch = async () => {
    setLoading(true);
    setError('');

    try {
      const params = module === 'location' ? { q: query } : { q: query, ...moduleFilters };
      const data = await fetchWeather(module, params);
      setPayload(data);
    } catch (err) {
      setPayload(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="glass-panel header-panel">
        <h1>WeatherFlow</h1>
        <p>
          SaaS weather intelligence workspace powered by WeatherAPI endpoints.
          <span className="mono"> Base URL: {BASE_URL}</span>
        </p>
      </section>

      <section className="glass-panel controls-panel">
        <div className="search-row">
          <label>
            Location Search
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="City, coordinates, or airport" />
          </label>
          <button onClick={executeSearch} disabled={loading || !query.trim()}>
            {loading ? 'Loading…' : 'Run Query'}
          </button>
        </div>

        <div className="module-tabs">
          {modules.map((item) => (
            <button
              key={item.key}
              className={item.key === module ? 'active' : ''}
              onClick={() => setModule(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="filter-grid">
          {(module === 'forecast' || module === 'marine') && (
            <label>
              Days
              <input
                type="number"
                min="1"
                max="10"
                value={moduleFilters.days || '3'}
                onChange={(e) => updateFilter('days', e.target.value)}
              />
            </label>
          )}

          {(module === 'historical' || module === 'marine') && (
            <label>
              Date
              <input type="date" value={moduleFilters.dt || today} onChange={(e) => updateFilter('dt', e.target.value)} />
            </label>
          )}

          {module === 'current' && (
            <label>
              AQI
              <select value={moduleFilters.aqi || 'yes'} onChange={(e) => updateFilter('aqi', e.target.value)}>
                <option value="yes">Include AQI</option>
                <option value="no">Exclude AQI</option>
              </select>
            </label>
          )}

          {module === 'marine' && (
            <label>
              Tides
              <select value={moduleFilters.tides || 'yes'} onChange={(e) => updateFilter('tides', e.target.value)}>
                <option value="yes">Include tides</option>
                <option value="no">Hide tides</option>
              </select>
            </label>
          )}

          {module === 'forecast' && (
            <label>
              Alerts
              <select value={moduleFilters.alerts || 'yes'} onChange={(e) => updateFilter('alerts', e.target.value)}>
                <option value="yes">With alerts</option>
                <option value="no">No alerts</option>
              </select>
            </label>
          )}
        </div>
      </section>

      <section className="glass-panel result-panel">
        <div className="result-head">
          <h2>Response Viewer</h2>
          <span>{module.toUpperCase()} endpoint</span>
        </div>
        {error && <div className="status error">{error}</div>}
        {!error && !payload && <div className="status">Run a query to see weather details.</div>}
        {payload && <pre>{JSON.stringify(payload, null, 2)}</pre>}
      </section>
    </main>
  );
}

export default App;
