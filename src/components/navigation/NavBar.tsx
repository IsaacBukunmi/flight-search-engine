import { Box, Container, Stack, Typography, IconButton } from '@mui/material'
import { BookmarkIcon, Plane, Sun, Moon } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from '../../contexts/ThemeContext'

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, toggleTheme } = useTheme();

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleSavedClick = () => {
    navigate('/saved');
  };

  return (
    <Box 
      paddingY={{ xs: 2, sm: 3 }}
      borderBottom={1} 
      borderColor="divider" 
      bgcolor="background.paper" 
      marginBottom={{ xs: 2, sm: 4 }}
    >
      <Container maxWidth={'xl'}>
        <Box display="flex" justifyContent="space-between">
          <Stack 
            direction={"row"} 
            gap={1} 
            alignItems={"center"}
            onClick={handleLogoClick}
            sx={{ cursor: 'pointer' }}
          >
            <Plane />
            <Typography variant="subtitle1" sx={{ display: { xs: 'none', sm: 'block' } }}>Spotter Flight Search</Typography>
            <Typography variant="subtitle2" sx={{ display: { xs: 'block', sm: 'none' } }}>Spotter</Typography>
          </Stack>

          <Stack direction={"row"} gap={{ xs: 1, sm: 2 }} alignItems={"center"}>
            <Stack 
              direction={"row"} 
              gap={1} 
              alignItems={"center"}
              onClick={handleSavedClick}
              sx={{ 
                cursor: 'pointer',
                color: location.pathname === '/saved' ? 'primary.main' : 'inherit',
                '&:hover': { color: 'primary.main' }
              }}
            >
              <BookmarkIcon size={20} />
              <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>Saved</Typography>
            </Stack>
            <IconButton onClick={toggleTheme} color="inherit" size="small">
              {mode === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default NavBar