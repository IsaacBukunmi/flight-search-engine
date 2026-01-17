import { Box, Pagination } from "@mui/material"
import type { FlightSearchData } from "../../types"
import FlightCard from "./FlightCard";
import { useMemo, useState } from "react";

const ITEMS_PER_PAGE = 15

const FlightList = ({flights}:{flights: FlightSearchData[]}) => {
    const [page, setPage] = useState(1)

    const pageCount = Math.ceil(flights.length / ITEMS_PER_PAGE)

    const paginatedFlights = useMemo(() => {
        const start = (page - 1) * ITEMS_PER_PAGE
        return flights.slice(start, start + ITEMS_PER_PAGE)
    }, [flights, page])

    const handlePageChange = (e: React.ChangeEvent<unknown>, value:number) => {
        setPage(value)
        window.scrollTo({ top:0, behavior: 'smooth'})
    }

    return (
        <Box paddingBottom={4}>
            {
                paginatedFlights?.map((flight) => (
                    <FlightCard key={flight.id} flight={flight as FlightSearchData} />
                ))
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