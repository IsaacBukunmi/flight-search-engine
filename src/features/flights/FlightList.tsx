import { Box, Pagination } from "@mui/material"
import type { FlightSearchData } from "../../types"
import FlightCard from "./FlightCard";
import { useMemo, useState } from "react";
import { useAtom } from "jotai/react";
import { flightsAtom } from "../../store/flightStore";

const ITEMS_PER_PAGE = 15

const FlightList = ({flights}:{flights: FlightSearchData[]}) => {
    const [savedFlights, setSavedFlights]  = useAtom<FlightSearchData[]>(flightsAtom)
    const [page, setPage] = useState(1)

    const pageCount = Math.ceil(flights.length / ITEMS_PER_PAGE)

    const paginatedFlights = useMemo(() => {
        const start = (page - 1) * ITEMS_PER_PAGE
        return flights.slice(start, start + ITEMS_PER_PAGE)
    }, [flights, page])

    // Handle page change function
    const handlePageChange = (e: React.ChangeEvent<unknown>, value:number) => {
        console.log(e.target)
        setPage(value)
        window.scrollTo({ top:0, behavior: 'smooth'})
    }

    // Check if flight has been saved, if no, save flight data, if no, remove from saved flight list
    const handleSaveFlight = (flight: FlightSearchData) => {
        const existingFlight = savedFlights.find((sf) => sf.id === flight.id);
        if(!existingFlight){
            setSavedFlights((prev) => [...prev, flight])
        }else{
            setSavedFlights(prev => prev.filter(f => f.id !== flight.id));
        }
    }

    return (
        <Box paddingBottom={4}>
            {
                paginatedFlights?.map((flight) => {
                    const isBookmarked = savedFlights?.find(sf => sf.id === flight.id)?.id
                    return(
                        <FlightCard key={flight.id} flight={flight as FlightSearchData} isBookmarked={!!isBookmarked} handleSaveFlight={handleSaveFlight} />
                    )
                })
            }
            <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
                <Pagination 
                    count={pageCount} 
                    page={page} 
                    onChange={handlePageChange} 
                    color="primary" 
                    shape="rounded"
                    size="large"
                    variant="outlined"
                />
            </Box>
        </Box>
    )
}

export default FlightList