import React from 'react';
import BookingForm from './BookingForm';

const BookingPage = (props) => {
  return (
    <>
      <div className="booking-hero">
        <h1 className="booking-title">Table Reservation</h1>
        <p className="booking-subtitle">Reserve your table at Little Lemon</p>
      </div>
      
      <BookingForm 
        // Pass all props from App to BookingForm
        date={props.date}
        time={props.time}
        guests={props.guests}
        occasion={props.occasion}
        availableTimes={props.availableTimes}
        onDateChange={props.onDateChange}
        onTimeChange={props.onTimeChange}
        onGuestsChange={props.onGuestsChange}
        onOccasionChange={props.onOccasionChange}
        onSubmit={props.onSubmit}
      />
    </>
  );
};

export default BookingPage;