import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Paper, Typography, Box, useTheme } from '@mui/material';

export const PriceTrendGraph = ({ flights }: { flights: any[] }) => {
  const theme = useTheme();

  // Prepare data, and sort by departure time. data to be plotted with prices on y-axis and airlines on x-axis
  const data = [...flights]
    .sort((a, b) => new Date(a.outbound.departureTime).getTime() - new Date(b.outbound.departureTime).getTime())
    .map(f => ({
      time: new Date(f.outbound.departureTime).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      price: f.price,
      airline: f.airlineCode
    }));

  return (
        <Paper elevation={0} sx={{ p: {xs:1.5, sm:3}, borderRadius: 4, border: '1px solid', borderColor: 'divider', mb: 4, mt:1 }}>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Price Trend</Typography>
            <Box sx={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                <AreaChart data={data}>
                    <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.1}/>
                        <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0}/>
                    </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
                    <XAxis dataKey="airline" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                    <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke={theme.palette.primary.main} 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                    />
                </AreaChart>
                </ResponsiveContainer>
            </Box>
        </Paper>
  );
};