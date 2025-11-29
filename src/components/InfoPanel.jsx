import React from 'react';

const InfoPanel = ({ data, onClose }) => {
    if (!data) return null;

    return (
        <div className="info-panel" style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '300px',
            background: 'rgba(255, 255, 255, 0.9)',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
            zIndex: 100,
            color: '#333'
        }}>
            <button onClick={onClose} style={{ float: 'right', cursor: 'pointer' }}>X</button>
            <h2 style={{ marginTop: 0 }}>{data.name}</h2>
            <p>{data.description}</p>
            {data.type && <p><strong>Type:</strong> {data.type}</p>}
            <p><small>Lat: {data.lat}, Lng: {data.lng}</small></p>
            {data.status && <p><strong>Status:</strong> {data.status}</p>}
            {data.role && <p><strong>Role:</strong> {data.role}</p>}
        </div>
    );
};

export default InfoPanel;
