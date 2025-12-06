import React from "react";

export default function BookingsList() {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  return (
    <div className="container py-20">
      <h1>Your Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Occasion</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, i) => (
              <tr key={i}>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>{b.guests}</td>
                <td>{b.occasion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
