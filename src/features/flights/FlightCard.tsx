import { alpha, Box, Button, Card, CardContent, Checkbox, Chip, Stack, Typography } from "@mui/material"
import type { FlightSearchData } from "../../types"
import { Luggage, Plane } from "lucide-react"
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import dayjs from "dayjs"

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };


const FlightCard = ({flight, handleSaveFlight, isBookmarked}: {flight: FlightSearchData, handleSaveFlight: (arg: FlightSearchData) => void, isBookmarked: boolean}) => {

  return (
    <Card 
        elevation={0} 
        sx={{ 
            mb: 2, 
            borderRadius: 3, 
            border: '1px solid', 
            borderColor: 'divider',
            transition: '0.2s',
            '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.08)', borderColor: 'primary.light' },
            p:0
        }}
    >
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={0} alignItems="stretch">
                {/* Main content with padding */}
                <Box sx={{ px: { xs: 2, sm: 3 }, py: { xs: 2, sm: flight.return ? 2 :3 }, flexGrow: 1 }}>
                    <Stack direction={'row'} justifyContent={"space-between"} alignItems={"center"} marginBottom={{ xs: 2, sm: flight.return ? 1 : 3 }}>
                        <Box>
                            <Chip 
                                icon={<Luggage size={14} />} 
                                label="Baggage included" 
                                size="small" 
                                sx={{
                                    bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
                                    color: 'text.secondary',
                                    fontWeight: 500,
                                    borderRadius: 2,
                                    '& .MuiChip-icon': {
                                        color: 'text.secondary'
                                    }
                                }}
                            />
                        </Box>
                        <Box>
                            <Checkbox
                                {...label}
                                checked={isBookmarked}
                                onChange={() => handleSaveFlight(flight)}
                                icon={ <BookmarkBorderIcon />}
                                checkedIcon={<BookmarkIcon />}
                            />
                        </Box>
                    </Stack>
                    <Stack direction={{ xs: "column", sm: "row" }} width={"100%"} spacing={{ xs: 2, sm: 0 }}>
                        <Stack spacing={1} sx={{ minWidth: 120, textAlign: { xs: 'center', md: 'left' }, alignItems: { xs: 'center', sm: 'flex-start' } }}>
                            <Box 
                                sx={{ 
                                    width: 48, height: 48, bgcolor: 'action.hover', 
                                    borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' 
                                }}
                            >
                            <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
                                {flight.airlineCode}
                            </Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                                Outbound Flight
                            </Typography>
                        </Stack>
                        <Stack direction="row" spacing={{ xs: 1, sm: 3 }} alignItems="center" flexGrow={1} sx={{ width: '100%' }}>
                            <Box sx={{ textAlign: 'right', minWidth: 80 }}>
                                <Typography variant="h5" fontWeight={700}>{new Date(flight.outbound.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Typography>
                                <Typography fontSize={14} color="text.secondary"> {dayjs(flight.outbound.departureTime).format('ddd, D MMM')}</Typography>
                                <Typography variant="h6">{flight.outbound.origin}</Typography>
                            </Box>

                            <Box sx={{ flexGrow: 1, textAlign: 'center', position: 'relative' }}>
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: '0.75rem' }}>
                                    {flight.outbound.duration} • {flight.outbound.stops === 0 ? 'Non-stop' : `${flight.outbound.stops} stop${flight.outbound.stops > 1 ? 's' : ''}`}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box sx={{ flexGrow: 1, height: '2px', bgcolor: 'divider' }} />
                                    <Plane size={16} style={{ margin: '0 8px', color: '#098FA8' }} />
                                    <Box sx={{ flexGrow: 1, height: '2px', bgcolor: 'divider' }} />
                                </Box>
                                {flight.outbound.layovers && flight.outbound.layovers.length > 0 && (
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, fontSize: '0.75rem' }}>
                                        {flight.outbound.layovers.map(layover => `${layover.location} (${layover.duration})`).join(', ')}
                                    </Typography>
                                )}
                            </Box>
                            <Box sx={{ textAlign: 'left', minWidth: 80 }}>
                                <Typography variant="h5" fontWeight={700}>{new Date(flight.outbound.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Typography>
                                <Typography fontSize={14} color="text.secondary"> {dayjs(flight.outbound.arrivalTime).format('ddd, D MMM')}</Typography>
                                <Typography variant="h6">{flight.outbound.destination}</Typography>
                            </Box>
                        </Stack>
                    </Stack>

                    {/* Return leg info if it exists */}
                    {flight.return && (
                        <Stack direction={{ xs: "column", sm: "row" }} width={"100%"} marginTop={2} spacing={{ xs: 2, sm: 0 }}>
                             <Stack spacing={1} sx={{ minWidth: 120, textAlign: { xs: 'center', md: 'left' }, alignItems: { xs: 'center', sm: 'flex-start' } }}>
                                <Box 
                                    sx={{ 
                                        width: 48, height: 48, bgcolor: 'action.hover', 
                                        borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' 
                                    }}
                                >
                                <Typography variant="h6" color="primary" sx={{ fontWeight: 800 }}>
                                    {flight.airlineCode}
                                </Typography>
                                </Box>
                                <Typography variant="caption" color="text.secondary">
                                    Return Flight 
                                </Typography>
                            </Stack>
                            <Stack direction="row" spacing={{ xs: 1, sm: 3 }} alignItems="center" flexGrow={1} sx={{ width: '100%' }}>
                                <Box sx={{ textAlign: 'right', minWidth: 80 }}>
                                    <Typography variant="h5" fontWeight={700}>{new Date(flight.return.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Typography>
                                    <Typography fontSize={14} color="text.secondary"> {dayjs(flight.return.departureTime).format('ddd, D MMM')}</Typography>
                                    <Typography variant="h6">{flight.outbound.destination}</Typography>
                                </Box>

                                <Box sx={{ flexGrow: 1, textAlign: 'center', position: 'relative' }}>
                                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5, fontSize: '0.75rem' }}>
                                        {flight.return.duration} • {flight.return.stops === 0 ? 'Non-stop' : `${flight.return.stops} stop${flight.return.stops > 1 ? 's' : ''}`}
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box sx={{ flexGrow: 1, height: '2px', bgcolor: 'divider' }} />
                                        <Plane size={16} style={{ margin: '0 8px', color: '#098FA8' }} />
                                        <Box sx={{ flexGrow: 1, height: '2px', bgcolor: 'divider' }} />
                                    </Box>
                                    {flight.return.layovers && flight.return.layovers.length > 0 && (
                                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, fontSize: '0.75rem' }}>
                                            {flight.return.layovers.map(layover => `${layover.location} (${layover.duration})`).join(', ')}
                                        </Typography>
                                    )}
                                </Box>

                                <Box sx={{ textAlign: 'left', minWidth: 80 }}>
                                    <Typography variant="h5" fontWeight={700}>{new Date(flight.return.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Typography>
                                    <Typography fontSize={14} color="text.secondary"> {dayjs(flight.return.arrivalTime).format('ddd, D MMM')}</Typography>
                                    <Typography variant="h6">{flight.outbound.origin}</Typography>
                                </Box>
                            </Stack>
                        </Stack>
                    )}
                </Box>
                <Box 
                    sx={{ 
                        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                        display: 'flex', 
                        alignItems: 'center', 
                        minWidth: 200 
                    }}
                >
                    <Stack spacing={4} alignItems="center" sx={{ width: '100%', p: 3 }}>
                        <Typography variant="body2" color="text.secondary" fontSize={12} fontWeight={600} sx={{ textAlign: 'center', letterSpacing:2 }}>
                            {flight.cabin.replace("_", " ")}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                        {flight.currency.toLowerCase() === "eur" ? "€" : flight.currency}{flight.price}
                        </Typography>
                        <Button variant="contained" fullWidth sx={{ borderRadius: 2, mt: 1, fontSize:14,  fontWeight:500}}>
                            Book Now
                        </Button>
                    </Stack>
                </Box>
            </Stack>
        </CardContent>
    </Card>
  )
}

export default FlightCard