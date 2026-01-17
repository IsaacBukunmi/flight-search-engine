import { alpha, Autocomplete, Box, Button, Container, IconButton, Paper, Stack, TextField, Typography } from "@mui/material"
import { ArrowRightLeft, MapPin, MoveRight, Plane, PlaneLanding, PlaneTakeoff, Plus, Minus, Users } from "lucide-react"
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { useState, useEffect } from "react";
import dayjs, { Dayjs } from 'dayjs';
import { useLocations } from "./hooks/useLocations";
import type { FlightSearchParams } from "../../types";
import { useSearchParams } from "react-router-dom";

const FlightSearch = ({onSearch}:{onSearch: (args: FlightSearchParams) => void  }) => {
    const [searchParams] = useSearchParams();
    const [departureDate, setDepartureDate] = useState<Dayjs | null>(null);
    const [returnDate, setReturnDate] = useState<Dayjs | null>(null);
    const [flightType, setFlightType] = useState<'one-way' | 'round-trip'>('round-trip')
    const [originLocationValue, setOriginLocationValue] = useState('')
    const [destinationLocationValue, setDestinationLocationValue] = useState('')
    const [selectedOrigin, setSelectedOrigin] = useState('')
    const [selectedDestination, setSelectedDestination] = useState('')
    const [selectedOriginObject, setSelectedOriginObject] = useState<any>(null)
    const [selectedDestinationObject, setSelectedDestinationObject] = useState<any>(null)
    const [searchAttempted, setSearchAttempted] = useState(false)
    const [passengers, setPassengers] = useState(1)

    const { data: originLocations, isLoading: isLoadingOriginLocation } = useLocations(originLocationValue);
    const { data: destinationLocations, isLoading: isLoadingDestinationLocation } = useLocations(destinationLocationValue);

    // Auto-fill form from URL params on load
    useEffect(() => {
        const origin = searchParams.get('origin');
        const destination = searchParams.get('destination');
        const departureDate = searchParams.get('departureDate');
        const returnDate = searchParams.get('returnDate');
        const passengers = searchParams.get("adults")
        if(passengers){
            setPassengers(parseInt(passengers))
        }
        if (origin) {
            setSelectedOrigin(origin);
            setOriginLocationValue(origin); // Trigger search to populate options
        }
        if (destination) {
            setSelectedDestination(destination);
            setDestinationLocationValue(destination); // Trigger search to populate options
        }
        if (departureDate) setDepartureDate(dayjs(departureDate));
        if (returnDate) {
            setReturnDate(dayjs(returnDate));
            setFlightType('round-trip');
        } else {
            setFlightType('one-way');
        }
    }, [searchParams]);

    // Set the full objects when locations are loaded and we have selected codes
    useEffect(() => {
        if (selectedOrigin && originLocations) {
            const originObj = originLocations.find(loc => loc.iataCode === selectedOrigin);
            if (originObj) setSelectedOriginObject(originObj);
        }
    }, [selectedOrigin, originLocations]);

    useEffect(() => {
        if (selectedDestination && destinationLocations) {
            const destinationObj = destinationLocations.find(loc => loc.iataCode === selectedDestination);
            if (destinationObj) setSelectedDestinationObject(destinationObj);
        }
    }, [selectedDestination, destinationLocations]);

    console.log(departureDate)

    // Handler to change flight type
    const handleFlightTypeChange = () => {
        if(flightType === 'round-trip'){
            setFlightType('one-way')
        }else{
            setFlightType('round-trip')
        }
    }
    
    
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
             <Box
                // sx={{
                //     backgroundImage: 'url(../../../public/images/plane-illustration.png)',
                //     backgroundSize: 'cover',
                //     backgroundPosition: 'center',
                //     backgroundRepeat: 'no-repeat',
                //     minHeight: '20vh'
                // }}
            >
                <Paper 
                    elevation={0}
                    sx={{
                        p:4,
                        borderRadius: 4, 
                    }}
                >
                    <Paper
                        elevation={0} 
                        sx={{ 
                            width: '100%'
                        }}
                    >
                        <Stack 
                            direction={"row"} 
                            alignItems={"center"} 
                            marginBottom={3} 
                            gap={4} 
                            width="100%"
                        >
                            {/* Flight Type Toggle */}
                            <Stack 
                                direction={"row"} 
                                alignItems={"center"} 
                                gap={1} 
                                sx={{
                                    cursor:"pointer",
                                }}
                                onClick={() => handleFlightTypeChange()}
                            >
                                {
                                    flightType === "round-trip" ?
                                    <ArrowRightLeft color="#098FA8"/> :
                                    <MoveRight color="#098FA8" />
                                }
                                <Typography className="text" color="primary.main">
                                    {
                                        flightType === "round-trip" ?
                                        "Round Trip" :
                                        "One Way"
                                    }
                                </Typography>
                            </Stack>

                            {/* Passengers Counter */}
                            <Stack direction={"row"} alignItems={"center"} gap={2}>
                                <Stack direction={"row"} alignItems={"center"} gap={1}>
                                    <IconButton 
                                        size="small" 
                                        onClick={() => setPassengers(Math.max(1, passengers - 1))}
                                        disabled={passengers <= 1}
                                        sx={{ 
                                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                                            color:"primary.main",
                                            '&:disabled': {
                                                bgcolor: 'grey.100',
                                                color: 'grey.400'
                                            },
                                            '&:hover':{
                                                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                                                color:"primary.main",
                                            }
                                        }}
                                    >
                                        <Minus size={16} />
                                    </IconButton>
                                    <Users size={20} color="#098FA8" />
                                    <Typography variant="body1" sx={{ minWidth: 20, textAlign: 'center', fontWeight: 600 }}>
                                        {passengers}
                                    </Typography>
                                    <IconButton 
                                        size="small" 
                                        onClick={() => setPassengers(Math.min(9, passengers + 1))}
                                        disabled={passengers >= 9}
                                        sx={{ 
                                            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                                            color:"primary.main",
                                            '&:disabled': {
                                                bgcolor: 'grey.50',
                                                color: 'grey.300'
                                            },
                                            '&:hover':{
                                                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1), 
                                                color:"primary.main",
                                            }
                                        }}
                                    >
                                        <Plus size={16} />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        </Stack>
                        {/* <Button 
                                variant="text" 
                                startIcon={<ArrowRightLeft />}
                                sx={{ 
                                    px: 4, 
                                    py: 1.5,
                                    minWidth: { md: '160px' },
                                    height:55
                                }}
                            >
                                Round Trip
                            </Button> */}
                        <Stack 
                            direction={{ xs: 'column', md: 'row' }} 
                            spacing={1} 
                            alignItems="top"
                        >
                            {/* Origin Input */}
                            <Autocomplete
                                fullWidth
                                value={selectedOriginObject}
                                options={originLocations || []}
                                loading={isLoadingOriginLocation}
                                getOptionLabel={(option) => `${option.name} (${option.iataCode})`}
                                onChange={(_, newValue) => {
                                    setSelectedOriginObject(newValue);
                                    setSelectedOrigin(newValue?.iataCode as string);
                                }}
                                onInputChange={(_, val) => setOriginLocationValue(val)}
                                renderOption={(props, option) => {
                                    if(option.type.toLowerCase() === 'city'){
                                        return(
                                            <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <MapPin size={18} color="#64748b" />
                                                <Box>
                                                    <Typography variant="body1" sx={{ fontWeight: 500, textTransform:'capitalize' }}>
                                                        {option.city}, {option.country}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                    City in <span style={{textTransform:'capitalize'}}>{option.country}</span>
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )
                                    }else{
                                        return(
                                            <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <Plane size={18} color="#64748b" />
                                                <Box>
                                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                        {option.name} Airport ({option.iataCode})
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {option.city}, {option.country} 
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )
                                    }
                                }}
                                renderInput={(params) => (
                                    <TextField 
                                        {...params} 
                                        label="From" 
                                        variant="outlined"
                                        InputProps={{ ...params.InputProps, startAdornment: <PlaneTakeoff size={18} style={{ marginRight: 8 }} />, disableUnderline: true }}
                                    />
                                )}
                            />

                            {/* Destination Input */}
                            <Autocomplete
                                fullWidth
                                value={selectedDestinationObject}
                                options={destinationLocations || []}
                                loading={isLoadingDestinationLocation}
                                getOptionLabel={(option) => `${option.name} (${option.iataCode})`}
                                onInputChange={(_, val) => setDestinationLocationValue(val)}
                                onChange={(_, newValue) => {
                                    setSelectedDestinationObject(newValue);
                                    setSelectedDestination(newValue?.iataCode as string);
                                }}
                                renderOption={(props, option) => {
                                    if(option.type.toLowerCase() === 'city'){
                                        return(
                                            <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <MapPin size={18} color="#64748b" />
                                                <Box>
                                                    <Typography variant="body1" sx={{ fontWeight: 500, textTransform:'capitalize' }}>
                                                        {option.city}, {option.country}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                    City in <span style={{textTransform:'capitalize'}}>{option.country}</span>
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )
                                    }else{
                                        return(
                                            <Box component="li" {...props} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <Plane size={18} color="#64748b" />
                                                <Box>
                                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                        {option.name} Airport ({option.iataCode})
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {option.city}, {option.country} 
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        )
                                    }
                                }}
                                renderInput={(params) => (
                                    <TextField 
                                    {...params} 
                                    label="To" 
                                    variant="outlined"
                                    InputProps={{ ...params.InputProps, startAdornment: <PlaneLanding size={18} style={{ marginRight: 8 }} />, disableUnderline: true }}
                                    />
                                )}
                            />

                            {/* Departure Date */}
                            <DatePicker
                                label="Departure"
                                value={departureDate}
                                onChange={(newValue) => setDepartureDate(newValue)}
                                disablePast
                                slotProps={{ 
                                    textField: { 
                                        placeholder:"Departure", 
                                        variant: 'outlined', 
                                        fullWidth: true, 
                                        InputProps: { disableUnderline: true },
                                        error: searchAttempted && !departureDate,
                                        helperText: searchAttempted && !departureDate ? 'Departure date is required' : ''
                                    } 
                                }}
                            />

                            {/* Return Date */}
                            {
                                flightType === 'round-trip' &&
                                <DatePicker
                                    label="Return"
                                    value={returnDate}
                                    onChange={(newValue) => setReturnDate(newValue)}
                                    disablePast
                                    minDate={departureDate || undefined} // Prevents selecting return before departure
                                    slotProps={{ 
                                        textField: { 
                                            variant: 'outlined', 
                                            fullWidth: true, 
                                            InputProps: { disableUnderline: true },
                                            error: searchAttempted && flightType === 'round-trip' && !returnDate,
                                            helperText: searchAttempted && flightType === 'round-trip' && !returnDate ? 'Return date is required for round trips' : ''
                                        } 
                                    }}
                                />
                            }

                            {/* Search Button */}
                            <Button 
                                variant="contained" 
                                size="large"
                                sx={{ 
                                    px: 4, 
                                    py: 1.5,
                                    minWidth: { md: '160px' },
                                    height:55,
                                    fontSize:18,
                                    textTransform: 'none'
                                }}
                                onClick={() => {
                                    setSearchAttempted(true);
                                    
                                    // Validate required fields
                                    if (!departureDate) {
                                        return;
                                    }
                                    
                                    if (flightType === 'round-trip' && !returnDate) {
                                        return;
                                    }
                                    
                                    onSearch({
                                        origin: selectedOrigin,
                                        destination: selectedDestination,
                                        departureDate: departureDate ? departureDate.format('YYYY-MM-DD') : '',
                                        adults: passengers,
                                        returnDate: returnDate ? returnDate.format('YYYY-MM-DD') : undefined
                                    });
                                }}
                            >
                                Search
                            </Button>
                        </Stack>
                    </Paper>
                </Paper>
            </Box>
        </LocalizationProvider>
    )
    }

export default FlightSearch