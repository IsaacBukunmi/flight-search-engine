import { Box, Container, Stack, Typography } from '@mui/material'
import { Plane, Sun } from 'lucide-react'

const NavBar = () => {
  return (
    <Box paddingY={3} borderBottom={1} borderColor="grey.300" bgcolor={"#fff"} marginBottom={4}>
      <Container maxWidth={'xl'}>
        <Box display="flex" justifyContent="space-between">
          <Stack direction={"row"} gap={1} alignItems={"center"}>
            <Plane />
            <Typography variant="h6">Spotter Flight Search</Typography>
          </Stack>

          <Stack direction={"row"} gap={2}>
            <Typography>Flight History</Typography>
            <Typography>Saved</Typography>
            <Sun />
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}

export default NavBar