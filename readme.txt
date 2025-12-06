## Setup
Install VS Code Extensions
In VS Code, press Ctrl+Shift+X (or Cmd+Shift+X on Mac) to open Extensions, then search for and install:

ES7+ React/Redux/GraphQL/React-Native snippets by dsznajder
Auto Rename Tag by Jun Han
Trailing Spaces by Shardul Mahadik

git clone https://github.com/username/repo.git

in VS Code Terminal:
cd little-lemon
npm install

Tailwind is installed but not imported in the main style: App.css 
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

##Folder Structure: 
little-lemon/
├── public/                     # Public assets
│   ├── favicon.ico
│   ├── index.html        # OGP included for social media
│   ├── little-lemon-social.jpg
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   ├── og-image.jpg
│   └── robots.txt
├── src/                        # Source code
│   ├── _tests_/                # Test files
│   │   ├── BookingForm.test.js
│   │   ├── BookingPage.test.js
│   │   ├── BookingsList.test.js
│   │   ├── initializeTimes.test.js   # test only the function
│   │   ├── reducer.test.js
│   │   └── updateTimes.test.js   # test only the function
│   ├── assets/                 # Static assets (images, icons, etc.)
│   ├── components/             # Reusable UI components
│   │   ├── About.js
│   │   ├── BookingsList.js    # Show the booking list
│   │   ├── Footer.js
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   ├── Specials.js
│   │   └── Testimonials.js
│   ├── constants/              # ineffective: overwritten
│   ├── pages/                  # Page components
│   │   ├── AboutPage.js
│   │   ├── BookingPage.js
│   │   ├── ConfirmedBooking.js
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   └── OrderOnlinePage.js
│   ├── styles/                 # ineffective: overwritten
│   ├── App.js                  # Main App component
│   ├── App.css                  # Main App style
│   ├── BookingForm.js          # Booking form component
│   ├── bookingAPI.js           # API functions for bookings
│   ├── index.js                # Entry point
│   ├── index.css               # Global CSS
│   ├── reportWebVitals.js
│   ├── setupTests.js
├── .gitignore
├── package-lock.json
└── package.json

##Urls:
Homepage: http://localhost:3000/
BookingPage: http://localhost:3000/booking
BookingsList: http://localhost:3000/reservations
BookingConfirmation: http://localhost:3000/booking-confirmed


## Unit Tests

The project includes unit tests for the reducer functions `initializeTimes` and `updateTimes`:

- **Test Location**: `src/__tests__/reducer.test.js`
- **Tests Covered**:
  1. `initializeTimes` returns an array of available times
  2. `updateTimes` returns new times for UPDATE_TIMES action
  3. `updateTimes` returns same state for unknown actions

**Note**: The tests use Jest mocking to isolate the functions from the external API dependency (`fetchAPI`), demonstrating proper unit testing practices.


# Run all tests
npm test

# Run only the reducer tests
npm test -- reducer.test.js

# Run tests once without watch mode
npm test -- --watchAll=false


npm test -- --clearCache
rm -rf node_modules package-lock.json
npm install


