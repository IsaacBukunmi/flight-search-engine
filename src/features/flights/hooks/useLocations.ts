import { useQuery } from '@tanstack/react-query';
import amadeusClient from '../../../api/amadeus.client';
import { transformLocationData } from '../../../utils/helper';

export const useLocations = (keyword: string) => {
  return useQuery({
    queryKey: ['locations', keyword],
    queryFn: async () => {
      const { data } = await amadeusClient.get('/v1/reference-data/locations', {
        params: {
          subType: 'CITY,AIRPORT',
          keyword: keyword.toUpperCase(),
        },
      });
      return transformLocationData(data.data); 
    },
    enabled: !!keyword.length, 
    staleTime: 1000 * 60 * 60, // cache for an hour, since location don't change often
  });
};