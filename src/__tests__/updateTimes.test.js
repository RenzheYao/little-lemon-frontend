import { updateTimes } from "../App";
import * as api from "../bookingAPI";

describe("updateTimes", () => {
  it("should return new times for a given date", () => {
    const initialState = ["17:00", "18:00"];
    const mockTimes = ["18:00", "19:00"];

    // Mock fetchAPI to return new times
    jest.spyOn(api, "fetchAPI").mockReturnValue(mockTimes);

    const newState = updateTimes(initialState, { type: "UPDATE_TIMES", date: "2026-01-01" });

    expect(newState).toEqual(mockTimes);

    api.fetchAPI.mockRestore();
  });

  it("should return previous state for unknown action", () => {
    const initialState = ["17:00", "18:00"];
    const newState = updateTimes(initialState, { type: "UNKNOWN" });
    expect(newState).toEqual(initialState);
  });
});
