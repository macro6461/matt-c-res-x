# Matt C Res X 👋

This is a reservations dashboard built using [Expo](https://expo.dev) via [`create-expo-app`](https://www.npmjs.com/package/create-expo-app). This app allows users to search for available reservations over the current week and filter results via text search. This search encompasses guest names, emails, reservation IDs, and reservation titles.

## Setup and Run

1. Clone this repository.
2. Install dependencies with `npm install`.
3. To use the mock backend, run `cd backend` and `npm install`.
4. Once dependencies are installed, start the server by running `npm start`.
5. Return to the app root directory using `cd ..` and start the app with `npm start`. This will launch the Metro server.

In the output, you'll find options to open the app in a:

- [Development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo.

## 🏗️ Project Architecture

This project follows a decoupled, layered architecture to ensure a separation of concerns between the UI, state management, and data processing.

### Directory Structure

```text
.
├── App.tsx                 # Entrypoint of the React Native application
├── backend/                # Node.js server and mock database (Express)
│   ├── index.ts            # Server logic and API routes
│   └── data.json           # Mock database / Static JSON data
└── src/                    # Main application source code
    ├── api/                # Transport Layer: Constructs API requests (Fetch/Axios)
    ├── factory/            # Business Layer: Transforms & cleanses raw API data
    ├── store/              # Observer Layer: MobX State Management (The "Brain")
    ├── components/         # UI Layer: Lean, presentational React Native components
    ├── interfaces/         # Type Layer: Global TypeScript definitions/interfaces
    └── services/           # Helper Layer: Reusable utility & formatting methods

```

## Key Technical Decisions

1. **Leveraging MobX for global state management.** By keeping the app's state in a global store, I ensure ease of state sharing (while avoiding over-sharing) and keep the UI layer as lightweight as possible. While I could have used local state for some components, I wanted to demonstrate a production-ready state architecture designed for scale.

2. **Utilizing Moment.js for time and date management.** The library used for the calendar strip (`react-native-calendar-strip-moment-latest`) leverages Moment for its data processing. Using it globally ensures compatibility with third-party tools while offering convenient formatting options for the UI.

3. **Separating API requests into `ResFactory` (business layer) and `ResApi` (transport layer).** While the app is small, large enterprise applications should separate business logic (the "what") from transport logic (the "how") to maintain the Single Responsibility Principle and ensure scalability.

4. **Incorporating `debounce` in the search logic.** This ensures a positive user experience by reserving state updates for when the user has finished typing. For example, typing "He" and "l" in close succession triggers only one update instead of three. In mobile search, debouncing is imperative for performance and UX.

5. **Enhancing reservation data with `reservation_title` and `address`.** This ensures the mocked data is consistent with the real ResX application's behavior. In a real-world scenario, users are more likely to search by reservation title or restaurant name than by a specific unique ID.

6. **Leveraging TypeScript.** Maintaining scale and velocity is critical. Integrating TypeScript into React Native ensures type safety, code maintainability, and a smoother developer experience. I believe TypeScript is a non-negotiable for modern React/React Native development.

7. **Using `FlatList` for list rendering.** By using a virtualized list instead of mapping over a dataset, I significantly reduced memory overhead by rendering only visible items. While negligible for small lists, this is essential for performance as an application scales.

8. **Wrapping `renderItem` in `useCallback` in `ResList.tsx`.** This ensures enhanced prop stability and avoids unnecessary re-renders. It also improves virtualization efficiency—the primary reason for choosing `FlatList` in the first place.

## Tradeoffs made and why

For the calendar week strip, I initially considered [`react-native-calendar-strip`](https://www.npmjs.com/package/react-native-calendar-strip). However, given that it hasn't been updated in four years and contains high-severity vulnerabilities, I opted for a more recent [library](https://www.npmjs.com/package/react-native-calendar-strip-moment-latest) that accomplishes the same task with zero vulnerabilities. I added a log suppressor in `App.tsx` (line 8) for a non-critical warning that does not impact functionality.

## Future Improvements

1. **Robust Calendar Strip:** I would utilize a more robust or custom-built week calendar. While the current solution is sufficient, I would prefer to avoid libraries that require log suppression in a long-term production environment.

2. **Expanded REST Operations:** I would add more operations—such as selecting, claiming, or adding reservations—to fully mirror the ResX application.

3. **External API Integration:** I would incorporate a web-scraped or API feed from providers like Resy or OpenTable to make ResX a comprehensive shop for finding reservations, regardless of the provider.
