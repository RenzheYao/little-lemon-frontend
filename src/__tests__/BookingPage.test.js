// src/__tests__/BookingPage.test.js

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BookingPage from "../components/pages/BookingPage";
import { BrowserRouter } from "react-router-dom";

// Mock navigate function
const mockedNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockedNavigate,
}));

// SIMPLEST VERSION - Just test basics
describe("BookingPage Component", () => {
  it("renders booking form", () => {
    render(
      <BrowserRouter>
        <BookingPage
          date=""
          time="17:00"
          guests={1}
          occasion="Birthday"
          availableTimes={["17:00"]}
          onDateChange={jest.fn()}
          onTimeChange={jest.fn()}
          onGuestsChange={jest.fn()}
          onOccasionChange={jest.fn()}
          onSubmit={jest.fn()}
        />
      </BrowserRouter>
    );
    
    // Just check the form exists
    expect(screen.getByRole('form')).toBeInTheDocument();
    expect(screen.getByText(/Reserve a Table/i)).toBeInTheDocument();
  });
  
  it("has submit button", () => {
    render(
      <BrowserRouter>
        <BookingPage
          date=""
          time="17:00"
          guests={1}
          occasion="Birthday"
          availableTimes={["17:00"]}
          onDateChange={jest.fn()}
          onTimeChange={jest.fn()}
          onGuestsChange={jest.fn()}
          onOccasionChange={jest.fn()}
          onSubmit={jest.fn()}
        />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Make Your Reservation/i)).toBeInTheDocument();
  });
});