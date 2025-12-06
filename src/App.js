// React + hooks
import React, { useReducer} from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Specials from './components/Specials';
import Testimonials from './components/Testimonials';
import About from './components/About';
import BookingPage from './components/pages/BookingPage';
import ConfirmedBooking from './components/pages/ConfirmedBooking';
import BookingsList from './components/BookingsList';

// API
import { fetchAPI, submitAPI } from './bookingAPI';

// Styles
import './App.css';


// Placeholder pages
const HomePage = () => (
  <>
    <Hero />
    <Specials />
    <Testimonials />
    <About />
  </>
);

const MenuPage = () => <div className="container py-20">Menu Page</div>;
const OrderOnlinePage = () => <div className="container py-20">Order Online Page</div>;
const LoginPage = () => <div className="container py-20">Login Page</div>;
const AboutPage = () => <div className="container py-20">About Page</div>;

// ✅ MOVE THESE FUNCTIONS HERE - OUTSIDE the App function
//export const initializeTimes = () => {
  // Initial available times
  //return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
//};
// ✅ STEP 2: Update initializeTimes to use fetchAPI
export const initializeTimes = () => {
  const today = new Date();
  return fetchAPI(today);
};

//export const updateTimes = (state, action) => {
  // For now, return the same times regardless of date
  // In the future, you can filter times based on the selected date
  //switch (action.type) {
    //case 'UPDATE_TIMES':
      // You can add logic here to filter times based on date
      // For now, returning same available times
      //return state;
    //default:
      //return state;
  //}
//};
// ✅ STEP 2: Update updateTimes to use fetchAPI
export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      const selectedDate = new Date(action.date);
      return fetchAPI(selectedDate);
    default:
      return state;
  }
};

function App() {
  // Step 1: Lift state up - use useReducer for availableTimes
  const [availableTimes, dispatch] = useReducer(updateTimes, null, initializeTimes);

  // Step 1: Lift other form states up to Main component
  const [date, setDate] = React.useState('');
  const [time, setTime] = React.useState('17:00');
  const [guests, setGuests] = React.useState(1);
  const [occasion, setOccasion] = React.useState('Birthday');

  const navigate = useNavigate();

  // Function to handle date change and dispatch action
  const handleDateChange = (selectedDate) => {
    console.log('App: Date changed to', selectedDate);
    setDate(selectedDate);
    // Step 2: Dispatch action when date changes
    dispatch({ type: 'UPDATE_TIMES', date: selectedDate });
  };

  // Handle form submission
  //const handleSubmit = (formData) => {
    //console.log('Booking submitted:', formData);
    // Read existing bookings
    //const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Add new one
    //bookings.push(formData);

    // Save back to localStorage
    //localStorage.setItem("bookings", JSON.stringify(bookings));
    //alert(`Reservation confirmed for ${formData.guests} guests on ${formData.date} at ${formData.time}`);
  //};

  

  const submitForm = (formData) => {
    const success = submitAPI(formData);

    if (success) {
      const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
      bookings.push(formData); // add new booking
      localStorage.setItem("bookings", JSON.stringify(bookings));

      navigate("/booking-confirmed");
    }
  };

  console.log('Hero:', Hero);
  console.log('Specials:', Specials);
  console.log('Testimonials:', Testimonials);
  console.log('About:', About);
  console.log('BookingPage:', BookingPage);
  console.log('ConfirmedBooking:', ConfirmedBooking);
  console.log('BookingsList:', BookingsList);


  return (
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/booking" element={
            <BookingPage 
              // Pass state and functions as props
              date={date}
              time={time}
              guests={guests}
              occasion={occasion}
              availableTimes={availableTimes}
              onDateChange={handleDateChange}
              onTimeChange={setTime}
              onGuestsChange={setGuests}
              onOccasionChange={setOccasion}
              onSubmit={submitForm}
            />
          } />
          <Route path="/order-online" element={<OrderOnlinePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reservations" element={<BookingsList />} />
          <Route path="/booking-confirmed" element={<ConfirmedBooking />} />
        </Routes>
        <Footer />
      </div>
  );
}

export default App;
