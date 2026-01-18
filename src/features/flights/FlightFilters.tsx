import { Box, Typography, Slider, FormGroup, FormControlLabel, Checkbox, Divider, Stack, Button, Collapse, IconButton } from '@mui/material';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FilterProps {
  filters: any;
  setFilters: (filters: any) => void;
  maxPrice: number;
  minPrice: number;
  airlines: string[];
  cabinClasses: string[];
}

export const FlightFilters = ({ filters, setFilters, maxPrice, minPrice, airlines, cabinClasses }: FilterProps) => {
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    stops: true,
    airlines: true,
    cabins: true
  });

  // toggle filter sections
  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // clear filter values
  const handleClearFilters = () => {
    setFilters({
      priceRange: [minPrice, maxPrice],
      nonStop: false,
      selectedAirlines: [],
      selectedCabins: []
    });
  };

  const SectionHeader = ({ title, sectionKey, expanded }: { title: string, sectionKey: keyof typeof expandedSections, expanded: boolean }) => (
    <Stack 
      direction="row" 
      justifyContent="space-between" 
      alignItems="center" 
      onClick={() => toggleSection(sectionKey)}
      sx={{ cursor: 'pointer', mb: 1 }}
    >
      <Typography variant="subtitle2" fontWeight={600}>{title}</Typography>
      <IconButton size="small" sx={{ p: 0 }}>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </IconButton>
    </Stack>
  );

  return (
    <Box sx={{ width: '100%', p: { xs: 1.5, sm: 2 }, bgcolor: 'background.paper', borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: { xs: 2, sm: 3 } }}>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.25rem' } }}>Filters</Typography>
        <Button 
          variant="text" 
          size="small"
          onClick={handleClearFilters}
          sx={{ 
            textTransform: 'none',
            color: 'main.primary',
            fontSize: { xs: 12, sm: 14 },
            fontWeight: 600
          }}
        >
          Reset
        </Button>
      </Stack>

      {/* Price Range Filter */}
      <SectionHeader title="Price Range" sectionKey="price" expanded={expandedSections.price} />
      <Collapse in={expandedSections.price}>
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
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography variant="caption">
            €{filters?.priceRange?.[0] || 0}
          </Typography>
          <Typography variant="caption">
            €{filters?.priceRange?.[1] || maxPrice}
          </Typography>
        </Stack>
      </Collapse>

      <Divider sx={{ my: { xs: 2, sm: 3 } }} />

      {/* Stops Filter */}
      <SectionHeader title="Stops" sectionKey="stops" expanded={expandedSections.stops} />
      <Collapse in={expandedSections.stops}>
        <FormGroup>
          <FormControlLabel 
            control={<Checkbox checked={filters?.nonStop} onChange={(e) => setFilters({ ...filters, nonStop: e.target.checked })} />} 
            label="Non-stop only" 
          />
        </FormGroup>
      </Collapse>

      <Divider sx={{ my: { xs: 2, sm: 3 } }} />

      {/* Airlines Filter */}
      <SectionHeader title="Airlines" sectionKey="airlines" expanded={expandedSections.airlines} />
      <Collapse in={expandedSections.airlines}>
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
      </Collapse>

      <Divider sx={{ my: { xs: 2, sm: 3 } }} />

      {/* Cabin Class Filter */}
      <SectionHeader title="Cabin Class" sectionKey="cabins" expanded={expandedSections.cabins} />
      <Collapse in={expandedSections.cabins}>
        <FormGroup>
          {cabinClasses.map((cabin) => (
            <FormControlLabel
              key={cabin}
              control={
                <Checkbox
                  checked={filters.selectedCabins?.includes(cabin)}
                  onChange={(e) => {
                    const newCabins = e.target.checked
                      ? [...(filters.selectedCabins || []), cabin]
                      : (filters.selectedCabins || []).filter((c: string) => c !== cabin);
                    setFilters({ ...filters, selectedCabins: newCabins });
                  }}
                />
              }
              label={cabin.replace("_", " ").toUpperCase()}
            />
          ))}
        </FormGroup>
      </Collapse>
    </Box>
  );
};