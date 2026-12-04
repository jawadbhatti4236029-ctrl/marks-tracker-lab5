// storage.js: saving and loading. Everything stored is text (JSON).
const STORAGE_KEY = "marksTracker.records";

function isValidRecord(item) {
  return item !== null
    && typeof item === "object"
    && Number.isInteger(item.id)
    && Object.keys(validateRecord(item)).length === 0;
}

function loadRecords() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed.filter(isValidRecord) : null;
  } catch (error) {
    console.error("Saved data is broken:", error.message);
    return null;
  }
}

function saveRecords(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (error) {
    console.error("Could not save:", error.message);
  }
}

function parseImport(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    return { ok: false, message: "That is not valid JSON: " + error.message };
  }
  if (!Array.isArray(parsed)) {
    return { ok: false, message: "The JSON must be an array of records." };
  }
  const badIndex = parsed.findIndex(item => !isValidRecord(item));
  if (badIndex !== -1) {
    return {
      ok: false,
      message: `Record ${badIndex + 1} is not valid. Nothing was imported.`,
    };
  }
  return {
    ok: true,
    message: `Imported ${parsed.length} records.`,
    records: parsed.map((item, i) => ({ ...item, id: i + 1 })),
  };
}
