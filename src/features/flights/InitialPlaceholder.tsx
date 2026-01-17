import { Box, Typography, Stack } from '@mui/material';
import PlaneIllustration from '../../../public/images/plane-illustration.png'; 

const InitialPlaceholder = ({isNoFlights}:{isNoFlights: boolean}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 5,
        textAlign: 'center',
      }}
    >
        <Box
            component="img"
            src={PlaneIllustration}
            alt="Plan your trip"
            sx={{
                width: '100%',
                maxWidth: 450,
                height: 'auto',
                marginBottom:3
            }}
        />
            <Stack spacing={1} alignItems="center">
                <Typography variant="h3" sx={{ fontWeight: 600 }}>
                    {
                        isNoFlights ? 'No flights found' : 'Ready to fly?'
                    }
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    { isNoFlights ? "There are no flights matching your current search criteria. Try changing your origin, destination, or travel dates." : "Enter your origin, destination, and dates above to find the best flight deals for your next adventure."}
                </Typography>
            </Stack>
        </Box>
    );
};

export default InitialPlaceholder;