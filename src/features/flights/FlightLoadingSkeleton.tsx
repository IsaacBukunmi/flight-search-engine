import { Card, CardContent, Stack, Box, Skeleton, Divider } from '@mui/material';

const FlightLoadingSkeleton = () => {
  return (
        <Card 
            elevation={0} 
            sx={{ 
                mb: 2, 
                borderRadius: 3, 
                border: '1px solid', 
                borderColor: 'divider',
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">
                
                {/* 1. Airline Logo Skeleton */}
                <Stack spacing={1} sx={{ minWidth: 120 }}>
                    <Skeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 2 }} />
                    <Skeleton variant="text" width={60} />
                </Stack>

                {/* 2. Route & Timing Skeleton */}
                <Stack direction="row" spacing={3} alignItems="center" flexGrow={1} sx={{ width: '100%' }}>
                    <Box sx={{ minWidth: 80 }}>
                    <Skeleton variant="text" width={50} height={30} />
                    <Skeleton variant="text" width={40} />
                    </Box>

                    <Box sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <Skeleton variant="text" width="60%" sx={{ mx: 'auto' }} />
                    <Skeleton variant="rectangular" height={2} width="100%" sx={{ my: 1 }} />
                    </Box>

                    <Box sx={{ minWidth: 80 }}>
                    <Skeleton variant="text" width={50} height={30} />
                    <Skeleton variant="text" width={40} />
                    </Box>
                </Stack>

                {/* 3. Pricing Section Skeleton */}
                <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />
                
                <Stack spacing={1} alignItems={{ xs: 'center', md: 'flex-end' }} sx={{ minWidth: 150 }}>
                    <Skeleton variant="text" width={80} height={40} />
                    <Skeleton variant="rounded" width={100} height={24} />
                    <Skeleton variant="rectangular" width="100%" height={36} sx={{ borderRadius: 2, mt: 1 }} />
                </Stack>

                </Stack>
            </CardContent>
        </Card>
  );
};

export default FlightLoadingSkeleton;