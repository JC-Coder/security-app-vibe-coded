import React, { useEffect } from "react";
import { Viewer, Entity, CustomDataSource } from "resium";
import { Cartesian3, Color } from "cesium";
import UserLocationMarker from "./UserLocationMarker";
import locations from "../data/locations.json";
import people from "../data/people.json";

const Globe = ({ onSelect, searchTarget, userLocation, viewerRef }) => {
    // Fly to user location when it's available
    useEffect(() => {
        if (userLocation && viewerRef.current && viewerRef.current.cesiumElement) {
            const viewer = viewerRef.current.cesiumElement;
            viewer.camera.flyTo({
                destination: Cartesian3.fromDegrees(userLocation.lng, userLocation.lat, 5000000),
                duration: 3
            });
        }
    }, [userLocation, viewerRef]);

    // Fly to search target
    useEffect(() => {
        if (searchTarget && viewerRef.current && viewerRef.current.cesiumElement) {
            const viewer = viewerRef.current.cesiumElement;
            viewer.camera.flyTo({
                destination: Cartesian3.fromDegrees(searchTarget.lng, searchTarget.lat, 10000000),
                duration: 2
            });
        }
    }, [searchTarget, viewerRef]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'active':
                return '#00FF00';
            case 'inactive':
                return '#FF0000';
            default:
                return '#FFFF00';
        }
    };

    // Generate avatar URL using DiceBear Avatars API
    const getAvatarUrl = (personId, status) => {
        const style = 'avataaars'; // Can be: avataaars, bottts, personas, initials
        const borderColor = getStatusColor(status).replace('#', '');
        return `https://api.dicebear.com/7.x/${style}/svg?seed=${personId}&backgroundColor=${borderColor}`;
    };

    const handleDataSourceLoad = (dataSource) => {
        if (dataSource && dataSource.cesiumElement) {
            const ds = dataSource.cesiumElement;
            ds.clustering.enabled = true;
            ds.clustering.pixelRange = 50;
            ds.clustering.minimumClusterSize = 5;
        }
    };

    return (
        <Viewer full ref={viewerRef}>
            {/* User location marker */}
            <UserLocationMarker location={userLocation} />

            {/* Static location markers */}
            {locations.map((loc) => (
                <Entity
                    key={loc.id}
                    name={loc.name}
                    position={Cartesian3.fromDegrees(loc.lng, loc.lat)}
                    point={{ pixelSize: 10, color: Color.BLUE }}
                    description={loc.description}
                    onClick={() => onSelect(loc)}
                />
            ))}

            {/* People markers with avatars and clustering */}
            <CustomDataSource
                name="people"
                onLoad={handleDataSourceLoad}
            >
                {people.map((person) => (
                    <Entity
                        key={person.id}
                        name={person.name}
                        position={Cartesian3.fromDegrees(person.lng, person.lat)}
                        billboard={{
                            image: getAvatarUrl(person.id, person.status),
                            width: 32,
                            height: 32,
                            verticalOrigin: 1, // BOTTOM
                            scaleByDistance: {
                                near: 1000,
                                nearValue: 1.5,
                                far: 10000000,
                                farValue: 0.5
                            }
                        }}
                        description={`${person.role} - ${person.status}`}
                        onClick={() => onSelect({ ...person, userLocation })}
                    />
                ))}
            </CustomDataSource>
        </Viewer>
    );
};

export default Globe;
