import { useQuery } from '@tanstack/react-query';
import amadeusClient from '../../../api/amadeus.client';
import type { FlightSearchParams } from '../../../types';
import { transformFlightSearchData } from '../../../utils/helper';

type FlightRequestParams = {
    originLocationCode: string
    destinationLocationCode: string
    departureDate: string
    returnDate?: string
    adults: number
}

export const useFlights = (params: FlightSearchParams) => {
  return useQuery({
    queryKey: ['flights', params],
    queryFn: async () => {
      const requestParams: FlightRequestParams = {
        originLocationCode: params.origin,
        destinationLocationCode: params.destination,
        departureDate: params.departureDate,
        adults: params.adults,
      };
      
      // Only add returnDate if it's provided and not empty
      if (params.returnDate && params.returnDate.trim() !== '') {
        requestParams.returnDate = params.returnDate;
      }

      const { data } = await amadeusClient.get('/v2/shopping/flight-offers', {
        params: requestParams,
      });
      console.log(data.data.slice(0, 10))
      return transformFlightSearchData(data.data); 
    },
    enabled: !!params.origin && !!params.destination, 
    staleTime: 1000 * 60 * 5, // Cache results for 5 minutes
  });
};