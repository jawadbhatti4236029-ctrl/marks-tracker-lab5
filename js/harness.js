// harness.js: tiny test runner for the debugging exercise.
const resultsEl = document.querySelector("#results");
const summaryEl = document.querySelector("#summary");
const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function runAll() {
  let passed = 0;
  for (const t of tests) {
    const li = document.createElement("li");
    try {
      t.fn();
      li.textContent = "PASS — " + t.name;
      li.style.color = "green";
      passed++;
    } catch (error) {
      li.textContent = "FAIL — " + t.name + " (" + error.message + ")";
      li.style.color = "crimson";
    }
    resultsEl.append(li);
  }
  summaryEl.textContent = `${passed} of ${tests.length} tests pass`;
}

document.addEventListener("DOMContentLoaded", runAll);
