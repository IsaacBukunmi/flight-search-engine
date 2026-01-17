import { Box, Typography, Slider, FormGroup, FormControlLabel, Checkbox, Divider, Stack } from '@mui/material';

interface FilterProps {
  filters: any;
  setFilters: (filters: any) => void;
  maxPrice: number;
  minPrice: number;
  airlines: string[];
}

export const FlightFilters = ({ filters, setFilters, maxPrice, minPrice, airlines }: FilterProps) => {
  return (
    <Box sx={{ width: '100%', p: 2, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 700 }}>Filters</Typography>

      {/* Price Range Filter */}
      <Typography variant="subtitle2" gutterBottom>Price Range</Typography>
        <Box sx={{px:1}}>
            <Slider
                value={filters?.priceRange || [minPrice, maxPrice]}
                min={minPrice}
                max={maxPrice}
                onChange={(_, value) => setFilters({ ...filters, priceRange: value })}
                valueLabelDisplay="auto"
                valueLabelFormat={(value) => `€${value}`}
                sx={{ mb: 1 }}
                disabled={maxPrice === 0}
            />
        </Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 4 }}>
        <Typography variant="caption">
          €{filters?.priceRange?.[0] || 0}
        </Typography>
        <Typography variant="caption">
          €{filters?.priceRange?.[1] || maxPrice}
        </Typography>
      </Stack>

      <Divider sx={{ my: 3 }} />

      {/* Stops Filter */}
      <Typography variant="subtitle2" gutterBottom>Stops</Typography>
      <FormGroup>
        <FormControlLabel 
          control={<Checkbox checked={filters?.nonStop} onChange={(e) => setFilters({ ...filters, nonStop: e.target.checked })} />} 
          label="Non-stop only" 
        />
      </FormGroup>

      <Divider sx={{ my: 3 }} />

      {/* Airlines Filter */}
      <Typography variant="subtitle2" gutterBottom>Airlines</Typography>
      <FormGroup>
        {airlines.map((code) => (
          <FormControlLabel
            key={code}
            control={
              <Checkbox
                checked={filters.selectedAirlines?.includes(code)}
                onChange={(e) => {
                  const newAirlines = e.target.checked
                    ? [...filters.selectedAirlines, code]
                    : filters.selectedAirlines.filter((a: string) => a !== code);
                  setFilters({ ...filters, selectedAirlines: newAirlines });
                }}
              />
            }
            label={code}
          />
        ))}
      </FormGroup>
    </Box>
  );
};