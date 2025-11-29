import React, { useEffect } from "react";
import { Viewer, Entity, CustomDataSource } from "resium";
import { Cartesian3, Color } from "cesium";
import locations from "../data/locations.json";
import people from "../data/people.json";

const Globe = ({ onSelect, searchTarget, viewerRef }) => {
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
                return Color.fromCssColorString('#00FF00');
            case 'inactive':
                return Color.fromCssColorString('#FF0000');
            default:
                return Color.fromCssColorString('#FFFF00');
        }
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

            {/* People markers with clustering */}
            <CustomDataSource
                name="people"
                onLoad={handleDataSourceLoad}
            >
                {people.map((person) => (
                    <Entity
                        key={person.id}
                        name={person.name}
                        position={Cartesian3.fromDegrees(person.lng, person.lat)}
                        point={{
                            pixelSize: 8,
                            color: getStatusColor(person.status)
                        }}
                        description={`${person.role} - ${person.status}`}
                        onClick={() => onSelect(person)}
                    />
                ))}
            </CustomDataSource>
        </Viewer>
    );
};

export default Globe;
