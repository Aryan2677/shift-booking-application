# Shift Booking App

A React Native application for managing work shifts. Users can view their booked shifts, browse available shifts, filter by city, and book or cancel shifts with real-time overlap detection.

## Features

### My Shifts Screen

- View all booked shifts grouped by date (Today, Tomorrow, or specific dates)
- Cancel booked shifts (only future shifts can be cancelled)
- See shift count and total hours per day
- Pull-to-refresh functionality
- Empty state when no shifts are booked

### Available Shifts Screen

- Browse all available shifts from now onwards
- Filter shifts by city (Helsinki, Tampere, Turku) with shift counts
- View shifts grouped by date
- Book available shifts
- Cancel booked shifts
- Automatic overlap detection - shifts overlapping with booked shifts are disabled
- Status indicators: "Booked" (gray) and "Overlapping" (red)
- Loading states during booking/cancelling operations

## Screenshots

### My Shifts Screen

<table>
<tr>
<td width="50%">
  
**Android**

<img src="./src/assets/screenshots/my_shifts_android.png" alt="My Shifts - Android" width="100%"/>

</td>
<td width="50%">
  
**iOS**

<img src="./src/assets/screenshots/my_shifts_ios.png" alt="My Shifts - iOS" width="100%"/>

</td>
</tr>
</table>

### Available Shifts Screen

<table>
<tr>
<td width="50%">
  
**Android**

<img src="./src/assets/screenshots/avail_shifts_android.png" alt="Available Shifts - Android" width="100%"/>

</td>
<td width="50%">
  
**iOS**

<img src="./src/assets/screenshots/avail_shifts_ios.png" alt="Available Shifts - iOS" width="100%"/>

</td>
</tr>
</table>

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (>= 20)
- **npm** or **yarn**
- **React Native development environment** set up:
  - For **Android**: Android Studio, JDK, Android SDK
  - For **iOS** (macOS only): Xcode, CocoaPods
- **API Server** running on `http://localhost:8080`

## Installation

1. **Clone the repository** navigate to the project directory

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install iOS dependencies** (iOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

## API Setup

The app requires a backend API server to be running. The API should be available at:

- **Android Emulator**: `http://10.0.2.2:8080`
- **iOS Simulator**: `http://localhost:8080`
- **Physical Device**: Your computer's IP address (e.g., `http://192.168.x.x:8080`)

### API Endpoints

The app uses the following endpoints:

- `GET /shifts` - Get all shifts
- `GET /shifts/:id` - Get a specific shift
- `POST /shifts/:id/book` - Book a shift
- `POST /shifts/:id/cancel` - Cancel a booked shift

### Starting the API Server

Make sure your API server is running before starting the app. The server should be accessible at the URLs mentioned above.

## Running the App

### Step 1: Start Metro Bundler

In the project root directory, run:

```bash
npm start
```

Or with cache reset:

```bash
npm start -- --reset-cache
```

### Step 2: Run on Android

Open a new terminal and run:

```bash
npm run android
```

**Note**: For Android emulator, the API base URL is automatically set to `http://10.0.2.2:8080`

### Step 3: Run on iOS

Open a new terminal and run:

```bash
npm run ios
```

**Note**: For iOS simulator, the API base URL is automatically set to `http://localhost:8080`

## Project Structure

```
src/
├── assets/
│   └── screenshots/          # App screenshots
├── components/               # Reusable UI components
│   ├── AvailableShiftItem/   # Shift item for available shifts
│   ├── Button/               # Reusable button component
│   ├── CityFilter/           # City filter component
│   ├── Header/               # Screen header
│   ├── ShiftGroup/           # Date-grouped shifts container
│   └── ShiftItem/            # Shift item for my shifts
├── constants/                # App constants
│   ├── colors.ts            # Color palette
│   ├── screenNames.ts       # Screen name constants
│   ├── strings.ts           # String constants
│   └── typography.ts        # Typography styles
├── hooks/                    # Custom React hooks
│   ├── useAvailableShifts.ts # Hook for available shifts
│   └── useShifts.ts         # Hook for my shifts
├── navigation/               # Navigation setup
│   ├── BottomTabNavigator.tsx
│   └── CustomTabs/          # Custom tab bar
├── screens/                  # Screen components
│   ├── AvailableShiftsScreen/
│   └── MyShiftsScreen/
├── service/                  # API service layer
│   ├── API_USAGE_GUIDE.md   # API documentation
│   ├── shiftsApi.ts         # Shift API calls
│   └── utils/
│       └── httpClient.ts    # HTTP client utilities
├── types/                    # TypeScript type definitions
│   └── shift.ts
└── utils/                    # Utility functions
    ├── dateUtils.ts         # Date/time utilities
    └── shiftUtils.ts        # Shift-related utilities
```

## Technologies Used

- **React Native** (0.82.1)
- **TypeScript**
- **React Navigation** - Bottom tab navigation
- **React Native Reanimated** - Animations
- **React Native Safe Area Context** - Safe area handling

## Key Features Implementation

### State Management

- Custom hooks (`useShifts`, `useAvailableShifts`) for clean state management
- API as single source of truth (no optimistic updates)
- Proper loading and error states

### Overlap Detection

- Automatically detects shifts that overlap with booked shifts
- Prevents booking overlapping shifts
- Visual indicators for overlapping shifts

### City Filtering

- Filter shifts by city (Helsinki, Tampere, Turku)
- Shows shift count per city
- Toggle filter on/off

### Date Grouping

- Groups shifts by date (Today, Tomorrow, or formatted date)
- Shows shift count and total hours per day
- Sorted chronologically

## Troubleshooting

### Network Request Failed

If you see "Network request failed" errors:

1. **Check API server is running** - Ensure the API server is running on port 8080
2. **Android Emulator**: Use `http://10.0.2.2:8080` (automatically configured)
3. **iOS Simulator**: Use `http://localhost:8080` (automatically configured)
4. **Physical Device**: Update the base URL in `src/service/utils/httpClient.ts` to your computer's IP address

### Metro Bundler Issues

If Metro bundler has issues:

```bash
npm start -- --reset-cache
```

### iOS Build Issues

If you encounter iOS build issues:

```bash
cd ios
pod install
cd ..
npm run ios
```

### Android Build Issues

If you encounter Android build issues:

```bash
cd android
./gradlew clean
cd ..
npm run android
```
