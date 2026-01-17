import { Box, Container, FormControlLabel, Grid, Skeleton, Switch, Typography } from "@mui/material"
import { HeroSection } from "./HeroSection"
import FlightSearch from "./FlightSearch"
import FlightList from "./FlightList"
import type { FlightSearchData, FlightSearchParams } from "../../types"
import { useEffect, useMemo, useState } from "react"
import { useFlights } from "./hooks/useFlights"
import { PriceTrendGraph } from "../analytics/PriceTrendGraph"
import { FlightFilters } from "./FlightFilters"
import InitialPlaceholder from "./InitialPlaceholder"
import FlightLoadingSkeleton from "./FlightLoadingSkeleton"
import { useSearchParams } from "react-router-dom"



const FlightDashboard = () => {
    const [urlSearchParams, setUrlSearchParams] = useSearchParams();
    // search state
    const [searchParams, setSearchParams] = useState<FlightSearchParams>({
        origin: urlSearchParams.get('origin') || '',
        destination: urlSearchParams.get('destination') || '',
        departureDate: urlSearchParams.get('departureDate') || '',
        returnDate: urlSearchParams.get('returnDate') ? urlSearchParams.get('returnDate') : '',
        adults: parseInt(urlSearchParams.get('adults') || '1')
    })

    const [filters, setFilters] = useState({
        priceRange: [0, 3000],
        nonStop: false,
        selectedAirlines: []
      });

      
    const [showPriceTrend, setShowPriceTrend] = useState(true);

    console.log(searchParams)

    // call useFlight hook with current state
    const { data: flights, isLoading: loadingFlights, isError, error } = useFlights(searchParams)


    const { maxPrice, minPrice, uniqueAirlines } = useMemo(() => {
        if (!flights?.length) return { maxPrice: 3000, minPrice: 0, uniqueAirlines: [] };
        const prices = flights.map(f => f.price);
        const airlines = Array.from(new Set(flights.map(f => f.airlineCode)));
        return {
          maxPrice: Math.max(...prices),
          minPrice: Math.min(...prices),
          uniqueAirlines: airlines
        };
      }, [flights]);


      
      // Logic to filter the flights in real-time
      const filteredFlights = flights?.filter((flight: any) => {
        const [minPrice, maxPrice] = filters.priceRange || [0, 3000];
        const matchesPrice = flight.price >= minPrice && flight.price <= maxPrice;
        const matchesStops = filters.nonStop ? flight.isNonStop : true;
        const matchesAirline = filters?.selectedAirlines?.length > 0 
          ? filters.selectedAirlines.includes(flight.airlineCode) 
          : true;
          
        return matchesPrice && matchesStops && matchesAirline;
      }) || [];

    console.log(flights)

    // handle flight search submission
    const handleSearch = (newParams: FlightSearchParams) => {
        setSearchParams(newParams)
        
        // Filter out undefined values for URL params
        const urlParams: Record<string, string> = {};
        Object.entries(newParams).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                urlParams[key] = String(value);
            }
        });
        setUrlSearchParams(urlParams);
    }

     // Update price range when min/maxPrice changes
     useEffect(() => {
        if (maxPrice > 0 && (!filters.priceRange || filters.priceRange[1] === 3000)) {
            setFilters(prev => ({
                ...prev,
                priceRange: [minPrice, maxPrice]
            }));
        }
    }, [maxPrice, minPrice]);
 
    return (
        <Container maxWidth="xl">
            <Box>
                {/* <HeroSection /> */}
                <FlightSearch onSearch={handleSearch}/>
                {
                    loadingFlights &&
                    <Box sx={{ py: 4 }}>
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>
                            Finding the best flights...
                        </Typography>
                        {[...Array(5)].map((_, index) => (
                        <FlightLoadingSkeleton key={index} />
                        ))}
                    </Box>
                }
                {
                    ((flights === undefined || flights.length === 0) && !loadingFlights) &&
                    <InitialPlaceholder isNoFlights={flights?.length === 0}/> 
                }
                {
                    (flights !== undefined && flights?.length > 0) &&
                    <>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py:2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                {filteredFlights?.length ? filteredFlights.length : 0} Results Found
                            </Typography>
                            <FormControlLabel
                                control={
                                    <Switch 
                                        checked={showPriceTrend} 
                                        onChange={(e) => setShowPriceTrend(e.target.checked)} 
                                    />
                                }
                                label="Price Trend"
                            />
                        </Box>
                        {
                            showPriceTrend && <PriceTrendGraph flights={filteredFlights as FlightSearchData[] || []}/>
                        }
                        <Grid container spacing={2}> 
                            <Grid size={3}>
                                <FlightFilters filters={filters} setFilters={setFilters} maxPrice={maxPrice} minPrice={minPrice} airlines={uniqueAirlines} />    
                            </Grid>
                            <Grid size={9}>
                                <FlightList flights={filteredFlights as FlightSearchData[]} />    
                            </Grid>
                        </Grid>
                    </>
                }
            </Box>
        </Container>
    )
}

export default FlightDashboard