import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from '../components//pages/BookingForm';
;

// ---------- HELPERS ----------
const setup = (props = {}) => {
  const defaultProps = {
    date: '',
    time: '',
    guests: 1,
    occasion: '',
    availableTimes: ['17:00', '18:00'],
    onDateChange: jest.fn(),
    onTimeChange: jest.fn(),
    onGuestsChange: jest.fn(),
    onOccasionChange: jest.fn(),
    onSubmit: jest.fn(),
  };
  return render(<BookingForm {...defaultProps} {...props} />);
};

// --------------------------------------------------------------
// TEST 1 — DATE FIELD VALIDATION
// --------------------------------------------------------------
test('shows error when selecting a date before today', () => {
  setup();

  const dateInput = screen.getByLabelText(/choose reservation date/i);

  // Pick a past date (1 day before today)
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const pastDateStr = yesterday.toISOString().split('T')[0];

  // Simulate user selecting the past date
  fireEvent.change(dateInput, { target: { value: pastDateStr } });

  // Check that the proper error message appears
  expect(
    screen.getByText('Cannot select a date in the past.')
  ).toBeInTheDocument();
});



// --------------------------------------------------------------
// TEST 2 — GUESTS FIELD VALIDATION
// --------------------------------------------------------------
test('shows error when entering less than 1 guest', () => {
  setup();

  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: 0 },
  });

  // ❗ Updated to include the period
  expect(
    screen.getByText('At least 1 guest is required.')
  ).toBeInTheDocument();
});

test('shows error when entering more than 10 guests', () => {
  setup();

  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: 15 },
  });

  // ❗ Updated to include the period
  expect(
    screen.getByText('Maximum 10 guests allowed.')
  ).toBeInTheDocument();
});


// --------------------------------------------------------------
// TEST 3 — SUBMITTING VALID FORM
// --------------------------------------------------------------
test('submits form when all fields are valid', () => {
  const onSubmitMock = jest.fn();

  setup({
    date: '2099-12-30',
    time: '18:00',
    guests: 4,
    occasion: 'Birthday',
    onSubmit: onSubmitMock,
  });

  fireEvent.click(screen.getByRole('button', { name: /make your reservation/i }));

  expect(onSubmitMock).toHaveBeenCalledTimes(1);
  expect(onSubmitMock).toHaveBeenCalledWith({
    date: '2099-12-30',
    time: '18:00',
    guests: 4,
    occasion: 'Birthday',
  });
});
