// validate.js: one rule per field. A rule returns "" (valid) or an error message.
const TYPES = ["Quiz", "Lab", "Assignment", "Midterm", "Final"];

function today() {
  return new Date().toISOString().slice(0, 10);
}

const rules = {
  course: (v) =>
    /^[A-Z]{3,4}\d{3}$/.test(v.trim().toUpperCase())
      ? ""
      : "Use a course code like CIT331 (3 or 4 letters, then 3 digits).",

  type: (v) =>
    TYPES.includes(v) ? "" : "Choose an assessment type.",

  obtained: (v) => {
    const n = Number(v);
    return v.trim() !== "" && Number.isFinite(n) && n >= 0
      ? ""
      : "Marks obtained must be 0 or more.";
  },

  total: (v) => {
    const n = Number(v);
    return Number.isInteger(n) && n >= 1 && n <= 200
      ? ""
      : "Total marks must be a whole number from 1 to 200.";
  },

  date: (v) =>
    v !== "" && v <= today() ? "" : "Pick a date that is not in the future.",
};

function validateRecord(data) {
  const errors = {};
  for (const [field, check] of Object.entries(rules)) {
    const message = check(String(data[field] ?? ""));
    if (message) errors[field] = message;
  }
  // A rule that compares two fields: only check it when both are valid
  if (!errors.obtained && !errors.total &&
      Number(data.obtained) > Number(data.total)) {
    errors.obtained = "Marks obtained cannot be more than the total.";
  }
  return errors;
}
