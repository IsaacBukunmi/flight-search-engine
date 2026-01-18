# Flight Search Engine

A modern, responsive flight search application built with React, TypeScript, and Material-UI. This application allows users to search for flights, filter results, save favorites, and switch between light and dark themes.

## Features

- **Flight Search**: Search for one-way or round-trip flights with autocomplete for origins and destinations
- **Advanced Filtering**: Filter flights by price range, number of stops, airlines, and cabin class
- **Layover Information**: Display detailed layover information including location and duration for connecting flights
- **Saved Flights**: Bookmark favorite flights for easy comparison
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between light and dark modes with persistent theme preference
- **URL State Management**: Search parameters are synced with the URL for easy sharing
- **Real-time Data**: Integration with Amadeus API for live flight data

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **UI Framework**: Material-UI (MUI) v6
- **State Management**: Jotai for global state, React Query for server state
- **Routing**: React Router v6
- **Date Handling**: Day.js with Material-UI date pickers
- **API Integration**: Axios with interceptors for Amadeus API
- **Performance Optimization**: Custom useDebounce hook for API call optimization
- **Build Tool**: Vite
- **Styling**: Emotion (CSS-in-JS) via MUI

## Project Structure

```
src/
├── api/                        # API configuration and clients
│   └── amadeus.client.ts      # Amadeus API client with OAuth interceptors
├── components/                # Reusable UI components
│   └── navigation/
│       └── NavBar.tsx         # Main navigation bar with theme toggle
├── contexts/                  # React contexts
│   └── ThemeContext.tsx       # Theme mode context and provider
├── features/                  # Feature-based modules
│   ├── analytics/
│   │   └── PriceTrendGraph.tsx # Flight price trend visualization
│   └── flights/
│       ├── hooks/
│       │   ├── useFlights.ts   # Flight search hook with React Query
│       │   └── useLocations.ts # Location autocomplete hook
│       ├── FlightCard.tsx      # Individual flight result card
│       ├── FlightDashboard.tsx # Main search dashboard
│       ├── FlightFilters.tsx   # Flight filtering sidebar
│       ├── FlightList.tsx      # Paginated flight results list
│       ├── FlightLoadingSkeleton.tsx # Loading skeleton component
│       ├── FlightSearch.tsx    # Flight search form
│       └── InitialPlaceholder.tsx # Empty state component
├── pages/                     # Page components
│   └── SavedFlights.tsx       # Saved flights page
├── providers/                 # Provider components
│   └── tanstack-provider.tsx  # React Query provider setup
├── store/                     # Global state management
│   └── flightStore.ts         # Jotai atoms for flight state
├── types/                     # TypeScript type definitions
│   └── index.ts               # Flight and location type interfaces
├── utils/                     # Utility functions
│   └── helper.ts              # Data transformation and formatting utilities
├── hooks/                     # Custom React hooks
│   └── useDebounce.ts         # Debounce hook for optimizing API calls
├── App.tsx                    # Main app component with routing
├── main.tsx                   # App entry point with providers
└── index.css                  # Global styles
```

## Key Components

### FlightSearch
- Autocomplete inputs for origin and destination airports with debounced search optimization
- Date pickers for departure and return dates
- Passenger counter with increment/decrement controls
- One-way vs round-trip toggle
- Form validation and error handling
- useDebounce hook implementation for optimized location API calls

### FlightCard
- Displays flight details including times, duration, and stops
- Shows layover information for connecting flights
- Bookmark functionality for saving flights
- Responsive layout adapting to screen size
- Conditional display of return flight information

### FlightFilters
- Price range slider with dynamic min/max values
- Airline selection with checkboxes
- Cabin class filtering
- Non-stop flights toggle
- Collapsible sections for better mobile UX

### Theme System
- Custom theme context with localStorage persistence
- Material-UI theme integration with dark/light modes
- Responsive theme toggle button in navigation
- Consistent color schemes across all components

## Environment Setup

Create a `.env` file in the root directory:

```
VITE_AMADEUS_API_KEY=your_amadeus_api_key
VITE_AMADEUS_API_SECRET=your_amadeus_api_secret
```

## Installation & Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## API Integration

The application integrates with the Amadeus API for flight data:

- **Flight Search**: `/v2/shopping/flight-offers`
- **Location Search**: `/v1/reference-data/locations`
- **OAuth Authentication**: Automatic token management with refresh

## State Management

- **Server State**: React Query for API data caching and synchronization
- **Global State**: Jotai atoms for saved flights with localStorage persistence
- **Component State**: React useState for local component state
- **URL State**: React Router for search parameter synchronization

## Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 600px (xs)
- **Tablet**: 600px - 960px (sm)
- **Desktop**: > 960px (md+)

Components adapt layouts, typography, and spacing based on screen size.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

---

**Note**: This project was developed with assistance from AI tools for generating this README file, implementing helper functions, UI improvements, fix bugs, and accessing up-to-date Material-UI documentation through an MCP server connection to ensure accurate component usage and best practices.
