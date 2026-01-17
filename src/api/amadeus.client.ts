import axios from 'axios';

const amadeusClient = axios.create({
  baseURL: 'https://test.api.amadeus.com',
});

let accessToken = '';

amadeusClient.interceptors.request.use(async (config) => {
  // Logic to fetch token if missing or expired
  if (!accessToken) {
    const response = await axios.post(
      `${import.meta.env.VITE_API_BASE_URL}/security/oauth2/token`,
      new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: import.meta.env.VITE_AMADEUS_CLIENT_ID,
        client_secret: import.meta.env.VITE_AMADEUS_CLIENT_SECRET,
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );
    accessToken = response.data.access_token; //
  }

  config.headers.Authorization = `Bearer ${accessToken}`; //
  return config;
});

export default amadeusClient;