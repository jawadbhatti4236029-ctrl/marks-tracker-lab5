// buggy.js: ten bugs to find and fix.

// Bug 1: strict mode catches an undeclared variable
"use strict";

// Bug 2: average of a list of numbers
function average(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total / numbers.length;
}

// Bug 3: percentage rounded to one decimal place (e.g. 17 / 20 -> 85)
function pctOneDecimal(obtained, total) {
  return Math.round((obtained / total) * 1000) / 10;
}

// Bug 4: grade boundary — 85 and above is A
function grade(p) {
  if (p >= 85) return "A";
  if (p >= 70) return "B";
  return "C";
}

// Bug 5: keep only passing marks (>= 50)
function passingOnly(list) {
  return list.filter(n => n >= 50);
}

// Bug 6: total obtained across records
function sumObtained(records) {
  return records.reduce((sum, r) => sum + r.obtained, 0);
}

// Bug 7: sort a copy by percentage descending without mutating input
function topFirst(records) {
  return [...records].sort((a, b) => (b.obtained / b.total) - (a.obtained / a.total));
}

// Bug 8: safe property read with a default
function readLabel(obj) {
  return obj?.label ?? "none";
}

// Bug 9: valid course code like CIT331 (3-4 letters + 3 digits)
function isCourseCode(text) {
  return /^[A-Z]{3,4}\d{3}$/.test(text.trim());
}

// Bug 10: parse JSON safely, returning null on invalid input
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}

// ---------- Tests (do not edit below this line) ----------
test("average of three numbers", () => {
  assertEqual(average([10, 20, 30]), 20, "mean");
});
test("percentage to one decimal", () => {
  assertEqual(pctOneDecimal(17, 20), 85, "17/20");
  assertEqual(pctOneDecimal(1, 3), 33.3, "1/3");
});
test("grade A at 85", () => {
  assertEqual(grade(85), "A", "85 is A");
  assertEqual(grade(84.9), "B", "84.9 is B");
});
test("passingOnly keeps 50", () => {
  assertEqual(JSON.stringify(passingOnly([40, 50, 80])), "[50,80]", "50 passes");
});
test("sumObtained adds marks", () => {
  const sample = [{ obtained: 10 }, { obtained: 25 }];
  assertEqual(sumObtained(sample), 35, "sum");
});
test("topFirst does not mutate original", () => {
  const input = [
    { course: "A", obtained: 5, total: 10 },
    { course: "B", obtained: 9, total: 10 },
  ];
  const sorted = topFirst(input);
  assertEqual(sorted[0].course, "B", "highest first");
  assertEqual(input[0].course, "A", "original untouched");
});
test("readLabel handles missing object", () => {
  assertEqual(readLabel(null), "none", "null");
  assertEqual(readLabel({}), "none", "missing label");
  assertEqual(readLabel({ label: "Quiz" }), "Quiz", "present");
});
test("isCourseCode checks pattern", () => {
  assertEqual(isCourseCode("CIT331"), true, "valid");
  assertEqual(isCourseCode("bad"), false, "invalid");
});
test("safeParse returns null on bad JSON", () => {
  assertEqual(safeParse("{not json"), null, "bad json");
  assertEqual(safeParse('{"ok":1}').ok, 1, "good json");
});
test("strict mode catches undeclared variable", () => {
  assertEqual(typeof undeclaredCheck, "undefined", "check");
});
