import React, { useState } from 'react';

const SearchBar = ({ items, onSelect }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    const handleSearch = (value) => {
        setQuery(value);
        if (value.trim()) {
            const filtered = items.filter(item =>
                item.name.toLowerCase().includes(value.toLowerCase())
            );
            setResults(filtered);
        } else {
            setResults([]);
        }
    };

    const handleSelect = (item) => {
        onSelect(item);
        setQuery('');
        setResults([]);
    };

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            zIndex: 100,
        }}>
            <input
                type="text"
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search locations or people..."
                style={{
                    padding: '10px',
                    width: '300px',
                    borderRadius: '4px',
                    border: '1px solid #ccc',
                    fontSize: '14px'
                }}
            />
            {results.length > 0 && (
                <div style={{
                    background: 'white',
                    marginTop: '5px',
                    borderRadius: '4px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                    maxHeight: '200px',
                    overflowY: 'auto'
                }}>
                    {results.map(item => (
                        <div
                            key={item.id}
                            onClick={() => handleSelect(item)}
                            style={{
                                padding: '10px',
                                cursor: 'pointer',
                                borderBottom: '1px solid #eee'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#f0f0f0'}
                            onMouseLeave={(e) => e.target.style.background = 'white'}
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
