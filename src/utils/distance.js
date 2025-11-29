/**
 * Calculate the great-circle distance between two points on Earth
 * using the Haversine formula
 * 
 * @param {number} lat1 - Latitude of first point
 * @param {number} lng1 - Longitude of first point
 * @param {number} lat2 - Latitude of second point
 * @param {number} lng2 - Longitude of second point
 * @returns {Object} Distance in kilometers and miles
 */
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const R = 6371; // Earth's radius in kilometers
  
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  const distanceKm = R * c;
  const distanceMiles = distanceKm * 0.621371;
  
  return {
    km: distanceKm,
    miles: distanceMiles
  };
};

/**
 * Format distance for display
 * 
 * @param {number} km - Distance in kilometers
 * @param {boolean} includeMiles - Whether to include miles
 * @returns {string} Formatted distance string
 */
export const formatDistance = (km, includeMiles = false) => {
  if (km === null || km === undefined || isNaN(km)) {
    return 'N/A';
  }
  
  const miles = km * 0.621371;
  
  if (includeMiles) {
    return `${km.toFixed(1)} km (${miles.toFixed(1)} mi)`;
  }
  
  return `${km.toFixed(1)} km`;
};

/**
 * Convert degrees to radians
 */
const toRadians = (degrees) => {
  return degrees * (Math.PI / 180);
};
