import React from 'react';
import { calculateDistance, formatDistance } from '../utils/distance';

const MarkerPopup = ({ data, onClose }) => {
    if (!data) return null;

    // Calculate distance if user location is available
    let distance = null;
    if (data.userLocation && data.lat && data.lng) {
        const dist = calculateDistance(
            data.userLocation.lat,
            data.userLocation.lng,
            data.lat,
            data.lng
        );
        distance = dist.km;
    }

    // Generate avatar URL for people markers
    const getAvatarUrl = (personId, status) => {
        if (!personId || !status) return null;
        const style = 'avataaars';
        const statusColor = status === 'active' ? '00FF00' : 'FF0000';
        return `https://api.dicebear.com/7.x/${style}/svg?seed=${personId}&backgroundColor=${statusColor}`;
    };

    const isPerson = data.role !== undefined;
    const avatarUrl = isPerson ? getAvatarUrl(data.id, data.status) : null;

    return (
        <div style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '320px',
            background: 'rgba(255, 255, 255, 0.95)',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            zIndex: 1000,
            color: '#333',
            backdropFilter: 'blur(10px)'
        }}>
            <button
                onClick={onClose}
                style={{
                    float: 'right',
                    cursor: 'pointer',
                    background: 'transparent',
                    border: 'none',
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: '#666'
                }}
            >
                ×
            </button>

            {avatarUrl && (
                <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                    <img
                        src={avatarUrl}
                        alt="Avatar"
                        style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            border: `3px solid ${data.status === 'active' ? '#00FF00' : '#FF0000'}`
                        }}
                    />
                </div>
            )}

            <h2 style={{ marginTop: 0, marginBottom: '10px', fontSize: '20px' }}>
                {data.name}
            </h2>

            {data.description && (
                <p style={{ marginBottom: '10px', color: '#666' }}>{data.description}</p>
            )}

            {data.type && (
                <p style={{ marginBottom: '5px' }}>
                    <strong>Type:</strong> {data.type}
                </p>
            )}

            {data.role && (
                <p style={{ marginBottom: '5px' }}>
                    <strong>Role:</strong> {data.role}
                </p>
            )}

            {data.status && (
                <p style={{ marginBottom: '5px' }}>
                    <strong>Status:</strong>
                    <span style={{
                        marginLeft: '8px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: data.status === 'active' ? '#00FF0020' : '#FF000020',
                        color: data.status === 'active' ? '#00AA00' : '#AA0000',
                        fontWeight: 'bold'
                    }}>
                        {data.status}
                    </span>
                </p>
            )}

            {distance !== null && (
                <p style={{
                    marginTop: '15px',
                    padding: '10px',
                    background: '#f0f0f0',
                    borderRadius: '6px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    color: '#0066FF'
                }}>
                    📍 {formatDistance(distance, true)} away
                </p>
            )}

            <p style={{ marginTop: '15px', fontSize: '12px', color: '#999' }}>
                <small>Lat: {data.lat?.toFixed(4)}, Lng: {data.lng?.toFixed(4)}</small>
            </p>

            {data.metadata?.notes && (
                <p style={{ marginTop: '10px', fontSize: '13px', fontStyle: 'italic', color: '#666' }}>
                    {data.metadata.notes}
                </p>
            )}
        </div>
    );
};

export default MarkerPopup;
