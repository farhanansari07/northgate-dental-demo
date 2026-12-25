/* EDIT CLINIC DETAILS HERE. All numbers below are fictional. */
window.CONFIG = {
  // ----- UK preset (active) -----
  name: "Northgate Dental Studio",
  city: "Leeds",
  address: "1 Example Street, Leeds (fictional address)",
  country: "GB",
  locale: "en-GB",
  phone: "0113 496 0000",
  whatsapp: "447700900123",          // digits only, with country code
  email: "hello@northgate.example",
  currency: "GBP",                   // must match a price key in data.js
  phonePattern: "^(\\+44|0)\\d{9,10}$",
  slotMinutes: 30,
  // Closed on these dates every year (MM-DD): Christmas, Boxing Day, New Year's Day.
  // Add a clinic's own holidays here, e.g. "08-15" for a Pune clinic.
  closedDates: ["12-25", "12-26", "01-01"],
  // 0 = Sunday ... 6 = Saturday. null = closed. 24-hour times.
  hours: { 0: null, 1: ["09:00","17:30"], 2: ["09:00","17:30"], 3: ["09:00","19:00"],
           4: ["09:00","17:30"], 5: ["09:00","17:00"], 6: ["10:00","14:00"] }

  /* ----- Pune / INR preset: replace the lines above (keep slotMinutes) -----
  name: "Your Clinic Name",
  city: "Pune",
  address: "Shop no., Road, Area, Pune",
  country: "IN",
  locale: "en-IN",
  phone: "+91 00000 00000",
  whatsapp: "910000000000",
  email: "hello@clinic.example",
  currency: "INR",
  phonePattern: "^(\\+91|0)?[6-9]\\d{9}$",
  closedDates: ["01-26", "08-15", "10-02", "12-25"],
  hours: { 0: null, 1: ["10:00","20:00"], 2: ["10:00","20:00"], 3: ["10:00","20:00"],
           4: ["10:00","20:00"], 5: ["10:00","20:00"], 6: ["10:00","18:00"] }
  */
};
