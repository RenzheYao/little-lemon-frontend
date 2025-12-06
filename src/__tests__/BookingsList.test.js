// src/__tests__/BookingsList.test.js
import React from "react";
import { render, screen } from "@testing-library/react";
import BookingsList from "../components/BookingsList";

const mockBookings = [
  { date: "2026-01-01", time: "17:00", guests: 2, occasion: "Birthday" },
  { date: "2026-01-02", time: "18:00", guests: 4, occasion: "Anniversary" },
];

describe("BookingsList Component", () => {
  beforeEach(() => {
    Storage.prototype.getItem = jest.fn(() => JSON.stringify(mockBookings));
  });

  it("renders all bookings from localStorage", () => {
    render(<BookingsList />);

    // Check table headers
    expect(screen.getByText("Date")).toBeInTheDocument();
    expect(screen.getByText("Time")).toBeInTheDocument();
    expect(screen.getByText("Guests")).toBeInTheDocument();
    expect(screen.getByText("Occasion")).toBeInTheDocument();

    // Check each booking appears in the table
    mockBookings.forEach((booking) => {
      // Use exact string matching for dates (not regex)
      expect(screen.getByText(booking.date)).toBeInTheDocument();
      expect(screen.getByText(booking.time)).toBeInTheDocument();
      
      // For numbers, check they appear somewhere (not specific element)
      const tableContent = screen.getByRole('table').textContent;
      expect(tableContent).toContain(booking.guests.toString());
      expect(tableContent).toContain(booking.occasion);
    });
  });

  it("shows a message if no bookings are found", () => {
    Storage.prototype.getItem = jest.fn(() => null);
    render(<BookingsList />);
    expect(screen.getByText(/No bookings found/i)).toBeInTheDocument();
  });
});
