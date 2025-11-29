TODO: 

0.5. Don't use name of users from the json because the original data source would not provide the names.
1. we need the start location to be the location of the current user browsing if not able to get user browsing location , use this as the default ({
    "id": "ng2",
    "name": "Lagos",
    "lat": 6.4541,
    "lng": 3.3947,
    "type": "city",
    "description": "Largest city and economic hub of Nigeria"  
  })
2. we need to replace the markers with random avatars showing people (use a custom avatar library for this ).
3. when a marker is clicked, it should open a popup with the user's details (name, location, status, role, metadata) close to the marker and not at the upper 
4. Pinpoint user current location on the map also so user can know how close he is to the people
5. when i click on a user, tell me the distance from my location to their location 