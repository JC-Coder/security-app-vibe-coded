import React, { useState, useRef } from 'react';
import Globe from './components/Globe';
import InfoPanel from './components/InfoPanel';
import SearchBar from './components/SearchBar';
import locations from './data/locations.json';
import people from './data/people.json';
import './styles/app.css';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTarget, setSearchTarget] = useState(null);
  const viewerRef = useRef(null);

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
        viewerRef={viewerRef}
      />
      <InfoPanel data={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

export default App;
