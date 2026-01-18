import type { FlightSearchData, LocationOption } from "../types";
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

// helper function to capitalize first word of each string
export const capitalizeWords = (str: string): string => {
    return str.split(' ').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
};

// Helper function to convert amadeus location data into a simplified location data
export const transformLocationData = (data: any): LocationOption[] => {
    const rawLocations = data
    const transformedLocations = rawLocations.map((location: any) => {
        return {
            id: location.id,
            name: capitalizeWords(location.name),   
            detailedName: capitalizeWords(location.detailedName),
            city: capitalizeWords(location.address.cityName),   
            country: capitalizeWords(location.address.countryName),   
            iataCode: location.iataCode,
            type: location.subType
        }
    })

    return transformedLocations
}

// helper function to convert flight duration to a readable format
const parseDuration = (pt: string) => {
    const dur = dayjs.duration(pt);
    return `${Math.floor(dur.asHours())}h ${dur.minutes()}m`;
};

// Helper function to calculate layover information
const calculateLayovers = (segments: any[]) => {
    if (segments.length <= 1) return [];
    
    const layovers = [];
    for (let i = 0; i < segments.length - 1; i++) {
        const currentSegment = segments[i];
        const nextSegment = segments[i + 1];
        
        const arrivalTime = dayjs(currentSegment.arrival.at);
        const departureTime = dayjs(nextSegment.departure.at);
        const layoverDuration = departureTime.diff(arrivalTime, 'minutes');
        
        layovers.push({
            location: currentSegment.arrival.iataCode,
            duration: Math.floor(layoverDuration / 60) + 'h ' + (layoverDuration % 60) + 'm'
        });
    }
    
    return layovers;
};

// Helper function to convert amadeus flight data into a simplified flight data
export const transformFlightSearchData = (rawFlightData: any): FlightSearchData[] => {
    const transformedFlights = rawFlightData.map((flight: any) => {
        const outbound = flight.itineraries[0];
        const returnLeg = flight.itineraries[1];
        return{
            id: flight.id, 
            price: parseFloat(flight.price.total),
            currency: flight.price.currency,
            airlineCode: flight.validatingAirlineCodes[0], 
            
            // Outbound details
            outbound: {
                origin: outbound.segments[0].departure.iataCode,
                destination: outbound.segments[outbound.segments.length - 1].arrival.iataCode,
                departureTime: outbound.segments[0].departure.at,
                arrivalTime: outbound.segments[outbound.segments.length - 1].arrival.at,
                stops: outbound.segments.length - 1, 
                duration: parseDuration(outbound.duration),
                layovers: calculateLayovers(outbound.segments),
            },

            // Return details (if round-trip)
            return: returnLeg ? {
            departureTime: returnLeg.segments[0].departure.at,
            arrivalTime: returnLeg.segments[returnLeg.segments.length - 1].arrival.at,
            stops: returnLeg.segments.length - 1,
            duration: parseDuration(returnLeg.duration),
            layovers: calculateLayovers(returnLeg.segments),
            } : null,

            // Metadata for Filtering
            cabin: flight.travelerPricings[0].fareDetailsBySegment[0].cabin,
            isNonStop: outbound.segments.length === 1 && (!returnLeg || returnLeg.segments.length === 1),
        }
    }) 

    return transformedFlights || []
}