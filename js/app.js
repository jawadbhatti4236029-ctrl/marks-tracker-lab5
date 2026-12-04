let records = [...sampleData];
const view = { course: "all", sort: "newest" };

const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");
const recordsBody = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");

const sorters = {
  newest: records => [...records].sort((a, b) => b.date.localeCompare(a.date)),
  highest: records => [...records].sort(
    (a, b) => percent(b.obtained, b.total) - percent(a.obtained, a.total)
  ),
  lowest: records => [...records].sort(
    (a, b) => percent(a.obtained, a.total) - percent(b.obtained, b.total)
  ),
  course: records => [...records].sort((a, b) => a.course.localeCompare(b.course)),
};

function visibleRecords() {
  const filtered = view.course === "all"
    ? records
    : records.filter(record => record.course === view.course);
  const sorter = sorters[view.sort] || sorters.newest;
  return sorter(filtered);
}

function makeCell(value) {
  const cell = document.createElement("td");
  cell.textContent = String(value);
  return cell;
}

function renderRow(record) {
  const row = document.createElement("tr");
  const pct = percent(record.obtained, record.total);
  const grade = letterGrade(pct);
  const gradeCell = document.createElement("td");
  const badge = document.createElement("span");

  badge.className = "badge";
  badge.dataset.grade = grade;
  badge.textContent = grade;
  gradeCell.append(badge);

  row.append(
    makeCell(record.course),
    makeCell(record.type),
    makeCell(`${record.obtained} / ${record.total}`),
    makeCell(`${Math.round(pct)}%`),
    gradeCell,
    makeCell(record.date),
    makeCell("")
  );
  return row;
}

function renderStats() {
  const summary = summarise(records);
  document.querySelector("#stat-count").textContent = String(summary.count);
  document.querySelector("#stat-average").textContent = `${Math.round(summary.average)}%`;
  document.querySelector("#stat-best").textContent = `${Math.round(summary.best)}%`;
  document.querySelector("#stat-passed").textContent = String(summary.passed);
}

function renderCourseOptions() {
  const selectedCourse = view.course;
  const courses = [...new Set(records.map(record => record.course))].sort();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All courses";
  courseSelect.replaceChildren(allOption);

  for (const course of courses) {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseSelect.append(option);
  }

  view.course = courses.includes(selectedCourse) ? selectedCourse : "all";
  courseSelect.value = view.course;
}

function render() {
  renderStats();
  renderCourseOptions();
  recordsBody.replaceChildren();

  const visible = visibleRecords();
  const rows = document.createDocumentFragment();
  for (const record of visible) rows.append(renderRow(record));
  recordsBody.append(rows);
  emptyMessage.hidden = visible.length > 0;
}

courseSelect.addEventListener("change", () => {
  view.course = courseSelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  view.sort = sortSelect.value;
  render();
});

// TASK 5: Add record form handling goes here.

// TASK 6: Backup, restore, and record management handlers go here.

render();
