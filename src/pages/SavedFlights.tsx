import { Box, Container, Typography } from '@mui/material';
import { useAtom } from 'jotai';
import { flightsAtom } from '../store/flightStore';
import FlightCard from '../features/flights/FlightCard';
import type { FlightSearchData } from '../types';

const SavedFlights = () => {
  const [savedFlights, setSavedFlights] = useAtom(flightsAtom);

  const handleSaveFlight = (flight: FlightSearchData) => {
    // Remove flight from saved flights
    setSavedFlights(prev => prev.filter(f => f.id !== flight.id));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Saved Flights
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your bookmarked flights for easy comparison
        </Typography>

        {savedFlights.length === 0 ? (
          <Box sx={{ 
            textAlign: 'center', 
            py: 8,
            bgcolor: 'grey.50',
            borderRadius: 3,
            border: '1px dashed',
            borderColor: 'grey.300'
          }}>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
              No saved flights yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Start searching and bookmark flights to see them here
            </Typography>
          </Box>
        ) : (
            <Box>
              {savedFlights.map((flight) => (
                <FlightCard 
                  key={flight.id} 
                  flight={flight} 
                  handleSaveFlight={handleSaveFlight}
                  isBookmarked={true}
                />
              ))}
            </Box>
        )}
      </Box>
    </Container>
  );
};

export default SavedFlights;