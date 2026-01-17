export interface FlightSearchParams {
    origin: string;
    destination: string;
    departureDate: string;
    returnDate?: string;
    adults: number;
}

export interface FlightSearchData {
    id: string;
    price: number;
    currency: string;
    airlineCode: string;
    outbound: {
        departureTime: string; 
        departureDate: string;
        arrivalTime: string;
        arrivalDate: string;   
        duration: string;  
        stops: number;
        origin: string;    
        destination: string;
    };
    return?: { // Optional for one-way
        departureTime: string;
        departureDate: string;
        arrivalTime: string;
        arrivalDate: string;   
        duration: string;
        stops: number;
    };
    cabin: string;
    numberOfSeats: number;
}

export interface LocationOption {
    id: string;
    name: string;      
    detailedName: string;
    city: string;    
    iataCode: string; 
    type: string;     
    country: string;
}