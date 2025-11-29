import React, { useState, useRef, useEffect } from 'react';
import Globe from './components/Globe';
import MarkerPopup from './components/MarkerPopup';
import SearchBar from './components/SearchBar';
import locations from './data/locations.json';
import people from './data/people.json';
import './styles/app.css';

// Default location: Lagos, Nigeria
const DEFAULT_LOCATION = {
  id: "ng2",
  name: "Lagos",
  lat: 6.4541,
  lng: 3.3947,
  type: "city",
  description: "Largest city and economic hub of Nigeria"
};

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTarget, setSearchTarget] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const viewerRef = useRef(null);

  // Get user's geolocation on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            name: "Your Location"
          });
        },
        (error) => {
          console.warn('Geolocation denied or unavailable, using Lagos as default:', error);
          setUserLocation(DEFAULT_LOCATION);
        }
      );
    } else {
      console.warn('Geolocation not supported, using Lagos as default');
      setUserLocation(DEFAULT_LOCATION);
    }
  }, []);

  const handleSearchSelect = (item) => {
    setSelectedItem(item);
    setSearchTarget(item);
  };

  // Combine locations and people for search
  const searchItems = [...locations, ...people];

  return (
    <div className="app-container">
      <SearchBar items={searchItems} onSelect={handleSearchSelect} />
      <Globe
        onSelect={setSelectedItem}
        searchTarget={searchTarget}
        userLocation={userLocation}
        viewerRef={viewerRef}
      />
      <MarkerPopup data={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

export default App;
