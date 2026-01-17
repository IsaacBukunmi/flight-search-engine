import { Box, Typography } from '@mui/material';
// import heroImg from '/images/hero-image.jpg'; 

export const HeroSection = () => {
  return (
    <Box paddingTop={15} paddingBottom={10}
    // sx={{
    //   position: 'relative',
    //   backgroundColor: 'primary.main',
    //   // A subtle gradient looks more "startup" than a flat color
    //   backgroundImage: 'linear-gradient(45deg, #1a73e8 30%, #0d47a1 90%)',
    //   color: 'white',
    //   pt: { xs: 8, md: 12 },
    //   pb: { xs: 15, md: 20 }, // Extra padding at bottom to let the search bar overlap
    //   textAlign: 'center',
    // }}
    >
        <Typography variant='h1' align='center' fontWeight={600} fontSize={70}>Search & Book Cheap Flight Tickets</Typography>
    </Box>
  );
};