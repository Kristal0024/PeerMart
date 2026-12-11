import { useAuth } from '@/context/AuthContext';
import axios from 'axios';
import { useEffect } from 'react';

const API_URL = import.meta.env.VITE_BAKEND_URL;

const LocationDetector= () => {
  const { token } = useAuth();

  useEffect(() => {
    if (!token) return;

    const detectLocation = async () => {
      try {
        // Step 1: Fetch the logged-in user's profile
        const response = await axios.get(
          `${API_URL}/api/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const user = response.data.user;

        // Step 2: Skip if location is already saved
        if (user?.location) return;

        // Step 3: Check browser support
        if (!navigator.geolocation) {
          console.log('Geolocation is not supported.');
          return;
        }

        // Step 4: Get the user's coordinates
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;

              // Step 5: Convert coordinates into a readable location
              const geoResponse = await axios.get(
                'https://nominatim.openstreetmap.org/reverse',
                {
                  params: {
                    format: 'jsonv2',
                    lat: latitude,
                    lon: longitude,
                  },
                }
              );

              const address = geoResponse.data.address || {};

              const city =
                address.city ||
                address.town ||
                address.village ||
                address.municipality ||
                address.suburb;

              const location = [
                city,
                address.state,
                address.country,
              ]
                .filter(Boolean)
                .join(', ');

              if (!location) {
                console.log('Could not determine the city.');
                return;
              }

              // Step 6: Save location to MongoDB through your backend
              await axios.patch(
                `${API_URL}/api/profile/location`,
                { location },
                {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                }
              );

              console.log('Location saved:', location);
            } catch (error) {
              console.error(
                'Could not process or save location:',
                error
              );
            }
          },
          (error) => {
            console.log(
              'Location detection failed:',
              error.message
            );
          },
          {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 0,
          }
        );
      } catch (error) {
        console.error(
          'Could not fetch user profile:',
          error
        );
      }
    };

    detectLocation();
  }, [token]);

  return null;
};

export default LocationDetector;
