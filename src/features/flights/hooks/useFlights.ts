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
      console.log(data.data)
      return transformFlightSearchData(data.data); 
    },
    enabled: !!params.origin && !!params.destination, // Only run if we have inputs
    staleTime: 1000 * 60 * 5, // Cache results for 5 minutes
  });
};