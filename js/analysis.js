// analysis.js: practise array methods on sampleData.
const out = document.querySelector("#out");

function show(label, value) {
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  out.textContent += label + ": " + text + "\n";
  console.log(label, value);
}

const pct = (r) => Math.round((r.obtained / r.total) * 100);

show("K0 records", sampleData.length);

// ---------- K. map: transform every record ----------
const percentages = sampleData.map(pct);
show("K1 percentages", percentages);

const labels = sampleData.map(r => `${r.course} ${r.type}`);
show("K2 first three labels", labels.slice(0, 3));

// ---------- L. filter: keep some records ----------
const failing = sampleData.filter(r => pct(r) < 50);
show("L1 failing count", failing.length);
show("L2 failing labels", failing.map(r => `${r.course} ${r.type}`));

const cit = sampleData.filter(r => r.course === "CIT331");
show("L3 CIT331 count", cit.length);

const afterRemove = sampleData.filter(r => r.id !== 4);
show("L4 after removing id 4", afterRemove.length);

// ---------- M. reduce: combine into one value ----------
const totalObtained = sampleData.reduce((sum, r) => sum + r.obtained, 0);
const totalPossible = sampleData.reduce((sum, r) => sum + r.total, 0);
show("M1 obtained / possible", totalObtained + " / " + totalPossible);
show("M2 weighted percentage", Math.round((totalObtained / totalPossible) * 100));

const best = sampleData.reduce((top, r) => (pct(r) > pct(top) ? r : top), sampleData[0]);
show("M3 best record", `${best.course} ${best.type} ${pct(best)}%`);

// ---------- N. find, findIndex, some, every ----------
const firstLab = sampleData.find(r => r.type === "Lab");
show("N1 first Lab", firstLab);
show("N2 find missing", sampleData.find(r => r.course === "ENG101"));
show("N3 index of id 7", sampleData.findIndex(r => r.id === 7));
show("N4 any below 50%", sampleData.some(r => pct(r) < 50));
show("N5 all have a date", sampleData.every(r => r.date !== ""));
show("N6 all above 50%", sampleData.every(r => pct(r) >= 50));

// ---------- O. sort: always sort a copy ----------
const byPercent = [...sampleData].sort((a, b) => pct(b) - pct(a));
show("O1 top three", byPercent.slice(0, 3).map(r => `${r.course} ${r.type} ${pct(r)}%`));

const byDate = [...sampleData].sort((a, b) => a.date.localeCompare(b.date));
show("O2 earliest", byDate[0].date);
show("O3 original first id still", sampleData[0].id);

show("O4 default sort of numbers", [10, 9, 100, 1].sort());
show("O5 numeric sort", [10, 9, 100, 1].sort((a, b) => a - b));

// ---------- P. chaining ----------
const citAverage = sampleData
  .filter(r => r.course === "CIT331")
  .map(pct)
  .reduce((sum, p, index, all) => sum + p / all.length, 0);
show("P1 CIT331 average", Math.round(citAverage));

const quizTotal = sampleData
  .filter(r => r.type === "Quiz")
  .map(r => r.obtained)
  .reduce((sum, n) => sum + n, 0);
show("P2 quiz marks obtained", quizTotal);

// ---------- Q. Group by course with reduce ----------
const groups = sampleData.reduce((result, r) => {
  if (!result[r.course]) result[r.course] = [];
  result[r.course].push(r);
  return result;
}, {});

for (const [courseCode, list] of Object.entries(groups)) {
  const avg = list.reduce((sum, r) => sum + pct(r), 0) / list.length;
  show("Q " + courseCode, `${list.length} records, average ${Math.round(avg)}%`);
}

const courses = [...new Set(sampleData.map(r => r.course))];
show("Q4 unique courses", courses);

// ---------- Challenges ----------
// R1. Total marks obtained in all Lab records.
const r1LabMarks = sampleData
  .filter(r => r.type === "Lab")
  .reduce((sum, r) => sum + r.obtained, 0);
show("R1 lab marks", r1LabMarks);

// R2. Labels of Midterm records with 60% or more, highest percentage first,
//     in the form "CIT331 Midterm 80%".
const r2Midterms = sampleData
  .filter(r => r.type === "Midterm" && pct(r) >= 60)
  .sort((a, b) => pct(b) - pct(a))
  .map(r => `${r.course} ${r.type} ${pct(r)}%`);
show("R2 midterms 60+", r2Midterms);

// R3. Average percentage of all Quiz records, rounded.
const quizRecords = sampleData.filter(r => r.type === "Quiz");
const r3QuizAvg = Math.round(
  quizRecords.reduce((sum, r) => sum + pct(r), 0) / quizRecords.length
);
show("R3 quiz average", r3QuizAvg);

// R4. The id of the record with the lowest percentage.
const lowestRecord = sampleData.reduce(
  (lowest, r) => (pct(r) < pct(lowest) ? r : lowest),
  sampleData[0]
);
show("R4 lowest pct id", lowestRecord.id);
