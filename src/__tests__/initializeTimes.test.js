import { initializeTimes } from "../App";
import * as api from "../bookingAPI";

describe("initializeTimes", () => {
  it("should return available times from fetchAPI", () => {
    // Mock fetchAPI to return a known array
    const mockTimes = ["17:00", "18:00", "19:00"];
    jest.spyOn(api, "fetchAPI").mockReturnValue(mockTimes);

    const times = initializeTimes();
    expect(times).toEqual(mockTimes);

    // Restore the original function
    api.fetchAPI.mockRestore();
  });
});
