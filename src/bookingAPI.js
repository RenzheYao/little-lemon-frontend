// Seeded random number generator
const seededRandom = function (seed) {
    var m = 2**35 - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
        return (s = s * a % m) / m;
    };
}

// Fetch available times based on date
export const fetchAPI = function(date) {
    let result = [];
    // Ensure date is a Date object, defaulting to today if not provided or invalid
    const dateObj = (date instanceof Date && !isNaN(date)) ? date : new Date();
    let random = seededRandom(dateObj.getDate()); // Seed based on the day of the month

    for(let i = 17; i <= 23; i++) {
        if(random() < 0.5) {
            result.push(i + ':00');
        }
        if(random() < 0.5) {
            result.push(i + ':30');
        }
    }
    return result;
};

// Submit API (returns true for success)
export const submitAPI = function(formData) {
    // In a real application, this would send data to a backend server.
    return true;
};