import React, { useState, useEffect } from 'react';

/**
 * BookingForm component for reserving a table.
 * It includes robust client-side validation and accessibility features.
 *
 * @param {object} props - Component props.
 * @param {string} props.date - The selected reservation date (YYYY-MM-DD).
 * @param {string} props.time - The selected reservation time (HH:MM).
 * @param {number} props.guests - The number of guests.
 * @param {string} props.occasion - The selected occasion.
 * @param {string[]} props.availableTimes - Array of time strings available for the selected date.
 * @param {function} props.onDateChange - Handler for date change.
 * @param {function} props.onTimeChange - Handler for time change.
 * @param {function} props.onGuestsChange - Handler for guests change.
 * @param {function} props.onOccasionChange - Handler for occasion change.
 * @param {function} props.onSubmit - Handler for form submission.
 */
function BookingForm({
  date = '',
  time = '', // Changed default to empty string for proper initial selection state
  guests = 1,
  occasion = '', // Changed default to empty string for proper initial selection state
  availableTimes = [],
  onDateChange = () => {},
  onTimeChange = () => {},
  onGuestsChange = () => {},
  onOccasionChange = () => {},
  onSubmit = () => {}
}) {
  // Error states for form fields
  const [dateError, setDateError] = useState('');
  const [timeError, setTimeError] = useState('');
  const [guestsError, setGuestsError] = useState('');
  const [occasionError, setOccasionError] = useState('');

  // Get today's date in YYYY-MM-DD format for the min attribute on the date input
  const today = new Date().toISOString().split('T')[0];

  // Helper to ensure availableTimes is always a usable array.
  const safeAvailableTimes = Array.isArray(availableTimes) && availableTimes.length > 0
    ? availableTimes
    : ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];


  // ====================================================================
  // Validation Logic
  // ====================================================================

  // Effect to handle cleanup or initial/external state changes, 
  useEffect(() => {
    // If the selected time is not in the new availableTimes list (e.g., date changed),
    if (time && !safeAvailableTimes.includes(time)) {
      // Clear the time to force the user to re-select a valid time.
      onTimeChange('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [availableTimes]);


  /**
   * Primary form validation check, used to control the submit button's disabled state.
   */
  const isFormValid = () => {
    // Check if required fields have values
    if (!date || !time || !guests || !occasion) {
        return false;
    }

    // Check for validation errors set by live handlers
    if (dateError || timeError || guestsError || occasionError) {
        return false;
    }

    // Date validation: Must not be in the past
    const selectedDate = new Date(date);
    const todayObj = new Date();
    todayObj.setHours(0, 0, 0, 0);
    if (selectedDate < todayObj) {
        return false;
    }

    // Guests validation: Must be between 1 and 10
    const guestNum = Number(guests);
    if (guestNum < 1 || guestNum > 10 || isNaN(guestNum)) {
        return false;
    }

    // Time validation: Must be a valid time for the selected date
    if (!safeAvailableTimes.includes(time)) {
      return false;
    }

    return true;
  };

  /**
   * Handles the final submission of the form. Includes definitive validation.
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Clear previous errors
    setDateError('');
    setTimeError('');
    setGuestsError('');
    setOccasionError('');

    let hasError = false;

    // 1. Date Validation
    if (!date) {
      setDateError('Please select a reservation date.');
      hasError = true;
    } else {
      const selectedDate = new Date(date);
      const todayObj = new Date();
      todayObj.setHours(0, 0, 0, 0);

      if (selectedDate < todayObj) {
        setDateError('Cannot select a date in the past.');
        hasError = true;
      }
    }

    // 2. Time Validation
    if (!time || !safeAvailableTimes.includes(time)) {
      setTimeError('Please select a valid time slot.');
      hasError = true;
    }

    // 3. Guests Validation
    const guestNum = Number(guests);
    if (isNaN(guestNum) || guestNum < 1) {
      setGuestsError('At least 1 guest is required.');
      hasError = true;
    } else if (guestNum > 10) {
      setGuestsError('Maximum 10 guests allowed.');
      hasError = true;
    }

    // 4. Occasion Validation
    if (!occasion) {
      setOccasionError('Please select an occasion.');
      hasError = true;
    }

    if (hasError) return;

    // If validation passes, construct data and call the parent submit handler
    const formData = { date, time, guests: guestNum, occasion };
    onSubmit(formData);
  };

  /**
   * Handles date change with instant feedback on past dates.
   */
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDateError(''); // Clear error on new input

    if (!selectedDate) {
        setDateError('Please select a reservation date.'); // 🔥 ADDED
    } else {
        const selectedDateObj = new Date(selectedDate);
        const todayObj = new Date();
        todayObj.setHours(0, 0, 0, 0);

        if (selectedDateObj < todayObj) {
            setDateError('Cannot select a date in the past.'); // 🔥 UPDATED
        } else {
            setDateError('');
        }
    }

    onDateChange(selectedDate); // Propagate change up
  };

  /**
   * Handles time change.
   */
  const handleTimeChange = (e) => {
    const value = e.target.value;
    if (!value) {
        setTimeError('Please select a valid time slot.'); // 🔥 ADDED
    } else {
        setTimeError('');
    }

    onTimeChange(value);
  };

  /**
   * Handles guests change with instant feedback on range limits.
   */
  const handleGuestsChange = (e) => {
    const value = e.target.value;
    const numValue = Number(value);

    if (!value) {
        setGuestsError('Please enter number of guests.'); // 🔥 ADDED
    } else if (numValue < 1) {
        setGuestsError('At least 1 guest is required.');
    } else if (numValue > 10) {
        setGuestsError('Maximum 10 guests allowed.');
    } else if (isNaN(numValue)) {
        setGuestsError('Please enter a valid number.');
    } else {
        setGuestsError('');
    }

    onGuestsChange(value);
  };

  /**
   * Handles occasion change.
   */
  const handleOccasionChange = (e) => {
    const value = e.target.value;
    if (!value) {
        setOccasionError('Please select an occasion.'); // 🔥 ADDED
    } else {
        setOccasionError('');
    }
    onOccasionChange(value);
  };

  // ====================================================================
  // Inline CSS Styles
  // ====================================================================

  const styles = {
    // Main layout container (equivalent to min-h-screen bg-gray-50 flex justify-center items-center)
    mainContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f9fafb', // gray-50
      padding: '1rem',
    },
    // Form container (equivalent to max-w-lg bg-white p-10 rounded-xl shadow-2xl)
    formContainer: {
      width: '100%',
      maxWidth: '512px', // max-w-lg
      backgroundColor: 'white',
      padding: '2.5rem', // p-10
      borderRadius: '0.75rem', // rounded-xl
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', // shadow-2xl
      border: '1px solid #e5e7eb', // border-gray-100
    },
    // Heading style
    heading: {
      fontSize: '1.875rem', // text-3xl
      fontWeight: '800', // font-extrabold
      color: '#047857', // green-700
      marginBottom: '1.5rem', // mb-6
      textAlign: 'center',
    },
    // Fieldset spacing (equivalent to space-y-6)
    fieldset: {
      border: 'none',
      padding: 0,
      margin: 0,
    },
    formGroup: {
      marginBottom: '1.5rem', // space-y-6
    },
    label: {
      display: 'block',
      fontSize: '0.875rem', // text-sm
      fontWeight: '500', // font-medium
      color: '#374151', // gray-700
      marginBottom: '0.25rem', // mb-1
    },
    requiredAsterisk: {
      color: '#ef4444', // red-500
      marginLeft: '0.25rem', // ml-1
    },
    baseInput: {
      width: '100%',
      padding: '0.75rem', // p-3
      border: '1px solid #d1d5db', // border-gray-300
      borderRadius: '0.5rem', // rounded-lg
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', // shadow-sm
      transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out',
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      appearance: 'none',
    },
    inputFocus: {
      borderColor: '#f59e0b', // yellow-500
      boxShadow: '0 0 0 3px rgba(245, 158, 11, 0.5)',
      outline: 'none',
    },
    errorInput: {
      borderColor: '#ef4444', // red-500
      boxShadow: '0 0 0 1px #ef4444', // ring-1 ring-red-500
    },
    errorMessage: {
      marginTop: '0.25rem', // mt-1
      fontSize: '0.875rem', // text-sm
      color: '#dc2626', // red-600
      fontWeight: '600', // font-semibold
    },
    formHint: {
      marginTop: '0.25rem', // mt-1
      fontSize: '0.75rem', // text-xs
      color: '#6b7280', // gray-500
    },
    submitButton: {
      width: '100%',
      marginTop: '2rem', // mt-8
      padding: '0.75rem', // p-3
      fontSize: '1.125rem', // text-lg
      fontWeight: '700', // font-bold
      color: 'white',
      borderRadius: '0.5rem', // rounded-lg
      transition: 'all 0.2s ease-in-out',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      border: 'none',
      cursor: 'pointer',
    },
    submitEnabled: {
      backgroundColor: '#f59e0b', // yellow-500
    },
    submitDisabled: {
      backgroundColor: '#9ca3af', // gray-400
      cursor: 'not-allowed',
    },
  };

  // Helper function for conditionally combining styles
  const getStyle = (base, error) => ({
    ...base,
    ...(error ? styles.errorInput : {}),
  });

  return (
    <div style={styles.mainContainer}>
        <form
            onSubmit={handleSubmit}
            style={styles.formContainer}
            aria-label="Reservation form for Little Lemon restaurant"
            noValidate
        >
            <h1 style={styles.heading} id="form-heading">
                Reserve a Table
            </h1>

            <fieldset style={styles.fieldset}>
                <legend style={{...styles.label, position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0}}>Reservation Details</legend>

                {/* Date Field */}
                <div style={styles.formGroup}>
                    <label htmlFor="res-date" style={styles.label}>
                        Choose reservation date
                        <span style={styles.requiredAsterisk} aria-hidden="true">*</span>
                    </label>
                    <input
                        type="date"
                        id="res-date"
                        value={date}
                        onChange={handleDateChange}
                        required
                        style={getStyle(styles.baseInput, dateError)}
                        aria-required="true"
                        aria-describedby={dateError ? 'date-error' : 'date-hint'}
                        aria-invalid={!!dateError}
                        min={today}
                        onFocus={(e) => e.target.style.boxShadow = styles.inputFocus.boxShadow}
                        onBlur={(e) => e.target.style.boxShadow = getStyle(styles.baseInput, dateError).boxShadow}
                    />
                    {!dateError ? (
                        <p id="date-hint" style={styles.formHint}>
                            Please select today or a future date.
                        </p>
                    ) : (
                        <p
                            id="date-error"
                            style={styles.errorMessage}
                            role="alert"
                            aria-live="polite"
                        >
                            {dateError}
                        </p>
                    )}
                </div>

                {/* Time Field */}
                <div style={styles.formGroup}>
                    <label htmlFor="res-time" style={styles.label}>
                        Choose reservation time
                        <span style={styles.requiredAsterisk} aria-hidden="true">*</span>
                    </label>
                    <select
                        id="res-time"
                        value={time}
                        onChange={handleTimeChange}
                        required
                        style={getStyle(styles.baseInput, timeError)}
                        aria-required="true"
                        aria-describedby={timeError ? 'time-error' : undefined}
                        aria-invalid={!!timeError}
                        onFocus={(e) => e.target.style.boxShadow = styles.inputFocus.boxShadow}
                        onBlur={(e) => e.target.style.boxShadow = getStyle(styles.baseInput, timeError).boxShadow}
                    >
                        {/* Always include a disabled placeholder option for better UX */}
                        <option value="" disabled>
                            Select a time
                        </option>
                        {safeAvailableTimes.map((availableTime) => (
                            <option key={availableTime} value={availableTime}>
                                {availableTime}
                            </option>
                        ))}
                    </select>
                    {timeError && (
                        <p
                            id="time-error"
                            style={styles.errorMessage}
                            role="alert"
                            aria-live="polite"
                        >
                            {timeError}
                        </p>
                    )}
                </div>

                {/* Guests Field */}
                <div style={styles.formGroup}>
                    <label htmlFor="guests" style={styles.label}>
                        Number of guests
                        <span style={styles.requiredAsterisk} aria-hidden="true">*</span>
                    </label>
                    <input
                        type="number"
                        id="guests"
                        min="1"
                        max="10"
                        value={guests}
                        onChange={handleGuestsChange}
                        required
                        style={getStyle(styles.baseInput, guestsError)}
                        aria-required="true"
                        aria-describedby={guestsError ? 'guests-error' : 'guests-hint'}
                        aria-invalid={!!guestsError}
                        onFocus={(e) => e.target.style.boxShadow = styles.inputFocus.boxShadow}
                        onBlur={(e) => e.target.style.boxShadow = getStyle(styles.baseInput, guestsError).boxShadow}
                    />
                    {!guestsError ? (
                        <p id="guests-hint" style={styles.formHint}>
                            Enter number of guests (1-10)
                        </p>
                    ) : (
                        <p
                            id="guests-error"
                            style={styles.errorMessage}
                            role="alert"
                            aria-live="polite"
                        >
                            {guestsError}
                        </p>
                    )}
                </div>

                {/* Occasion Field */}
                <div style={styles.formGroup}>
                    <label htmlFor="occasion" style={styles.label}>
                        Occasion
                        <span style={styles.requiredAsterisk} aria-hidden="true">*</span>
                    </label>
                    <select
                        id="occasion"
                        value={occasion}
                        onChange={handleOccasionChange}
                        required
                        style={getStyle(styles.baseInput, occasionError)}
                        aria-required="true"
                        aria-describedby={occasionError ? 'occasion-error' : undefined}
                        aria-invalid={!!occasionError}
                        onFocus={(e) => e.target.style.boxShadow = styles.inputFocus.boxShadow}
                        onBlur={(e) => e.target.style.boxShadow = getStyle(styles.baseInput, occasionError).boxShadow}
                    >
                        <option value="" disabled>
                            Select an occasion
                        </option>
                        <option value="Birthday">Birthday</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Business">Business Dinner</option>
                        <option value="Casual">Casual Dining</option>
                        <option value="Other">Other</option>
                    </select>
                    {occasionError && (
                        <p
                            id="occasion-error"
                            style={styles.errorMessage}
                            role="alert"
                            aria-live="polite"
                        >
                            {occasionError}
                        </p>
                    )}
                </div>
            </fieldset>

            {/* Form-level error summary (Visible only to screen readers) */}
            {(dateError || timeError || guestsError || occasionError) && (
                <div
                    className="sr-only" // Keeping sr-only class for accessibility
                    role="status"
                    aria-live="assertive"
                    aria-atomic="true"
                >
                    Form has errors. Please check the fields above.
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                style={{
                  ...styles.submitButton,
                  ...(isFormValid() ? styles.submitEnabled : styles.submitDisabled),
                }}
                aria-label="Make your reservation"
                aria-describedby="submit-hint"
                disabled={!isFormValid()}
                onMouseOver={(e) => {
                  if (isFormValid()) {
                    e.target.style.backgroundColor = '#d97706'; // yellow-600
                  }
                }}
                onMouseOut={(e) => {
                  if (isFormValid()) {
                    e.target.style.backgroundColor = styles.submitEnabled.backgroundColor;
                  }
                }}
            >
                Make Your Reservation
            </button>
            <p id="submit-hint" className="sr-only">
                Click to submit your reservation. All fields marked with an asterisk are required.
            </p>
        </form>
    </div>
  );
}

export default BookingForm;