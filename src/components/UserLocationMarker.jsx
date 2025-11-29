import React from 'react';
import { Entity } from 'resium';
import { Cartesian3, Color } from 'cesium';

const UserLocationMarker = ({ location }) => {
    if (!location) return null;

    return (
        <Entity
            name="Your Location"
            position={Cartesian3.fromDegrees(location.lng, location.lat)}
            point={{
                pixelSize: 12,
                color: Color.fromCssColorString('#0066FF'),
                outlineColor: Color.WHITE,
                outlineWidth: 2
            }}
            label={{
                text: '📍 You are here',
                font: '14px sans-serif',
                fillColor: Color.WHITE,
                outlineColor: Color.BLACK,
                outlineWidth: 2,
                style: 0, // FILL_AND_OUTLINE
                verticalOrigin: 1, // BOTTOM
                pixelOffset: new Cartesian3(0, -15, 0)
            }}
        />
    );
};

export default UserLocationMarker;
