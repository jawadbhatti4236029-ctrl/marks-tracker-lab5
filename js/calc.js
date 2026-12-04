// calc.js: pure functions. No DOM and no storage in this file.
function percent(obtained, total) {
  return (obtained / total) * 100;
}

function letterGrade(pct) {
  if (pct >= 85) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "F";
}

function summarise(records) {
  if (records.length === 0) {
    return { count: 0, average: 0, best: 0, passed: 0 };
  }
  const pcts = records.map(r => percent(r.obtained, r.total));
  const sum = pcts.reduce((total, p) => total + p, 0);
  return {
    count: records.length,
    average: sum / records.length,
    best: Math.max(...pcts),
    passed: pcts.filter(p => p >= 50).length,
  };
}
