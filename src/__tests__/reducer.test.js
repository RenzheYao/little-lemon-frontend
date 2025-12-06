// Use ES6 import instead of require
//import { initializeTimes, updateTimes } from '../App';

//test('initializeTimes returns correct times array', () => {
  //const result = initializeTimes();
  //expect(result).toEqual(['17:00', '18:00', '19:00', '20:00', '21:00', '22:00']);
//});

//test('updateTimes returns same state', () => {
  //const state = ['17:00', '18:00'];
  //const result = updateTimes(state, { type: 'UPDATE_TIMES' });
  //expect(result).toBe(state); // Same reference
//});

// reducer.test.js

jest.mock('../bookingAPI', () => ({
  fetchAPI: () => ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'],
  submitAPI: () => true
}));

// Direct import of named exports
import { initializeTimes, updateTimes } from '../App';

describe('Booking reducer functions', () => {
  test('initializeTimes returns an array', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
  });
  
  test('updateTimes returns array for UPDATE_TIMES', () => {
    const times = updateTimes([], { type: 'UPDATE_TIMES', date: '2023-12-25' });
    expect(Array.isArray(times)).toBe(true);
  });
  
  test('updateTimes returns same state for unknown action', () => {
    const state = ['17:00', '18:00'];
    const result = updateTimes(state, { type: 'UNKNOWN' });
    expect(result).toBe(state);
  });
});