function show(label, value) {
  const output = document.getElementById("output");
  const result = `${label}: ${String(value)}`;

  output.textContent += `${result}\n`;
  console.log(label, value);
}

// Section A: function declaration
function greet(name) {
  return `Hello, ${name}!`;
}

show("A - declaration", greet("CIT331"));

// Section B: parameters and return values
function calculateAverage(total, count) {
  return total / count;
}

show("B - average", calculateAverage(240, 3));

// Section C: function expression
const doubleMark = function (mark) {
  return mark * 2;
};

show("C - function expression", doubleMark(42));

// Section D: a function declaration can be called before its definition.
show("D - hoisted declaration", describeCourse());

function describeCourse() {
  return "CIT331 Marks Tracker";
}
