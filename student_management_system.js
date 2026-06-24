// ============================================
//   STUDENT RESULT MANAGEMENT SYSTEM
//   Author: CDIV•404 (Godswill John)
// ============================================

const students = [
  {
    id: 1,
    name: "John",
    age: 20,
    department: "Computer Science",
    scores: [70, 85, 90],
  },
  {
    id: 2,
    name: "Mary",
    age: 21,
    department: "Mathematics",
    scores: [40, 35, 45],
  },
  {
    id: 3,
    name: "Samuel",
    age: 19,
    department: "Physics",
    scores: [55, 60, 72],
  },
  {
    id: 4,
    name: "Grace",
    age: 22,
    department: "Engineering",
    scores: [88, 92, 95],
  },
  {
    id: 5,
    name: "Daniel",
    age: 20,
    department: "Biology",
    scores: [48, 50, 53],
  },
];

// ─── Helper: Calculate Average Score ──────────────────────────────────────────

function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

// ─── Task 1: Display All Students ─────────────────────────────────────────────

console.log("============================================");
console.log("         TASK 1: ALL STUDENTS               ");
console.log("============================================");

for (let i = 0; i < students.length; i++) {
  const student = students[i];
  console.log(
    `ID: ${student.id} | Name: ${student.name} | Department: ${student.department}`
  );
}

// ─── Task 2: Calculate Average Score ──────────────────────────────────────────

console.log("\n============================================");
console.log("      TASK 2: AVERAGE SCORES                ");
console.log("============================================");

for (let i = 0; i < students.length; i++) {
  const student = students[i];
  const avg = calculateAverage(student.scores);
  console.log(`${student.name} - Average Score: ${avg.toFixed(2)}`);
}

// ─── Task 3: Pass or Fail ──────────────────────────────────────────────────────

console.log("\n============================================");
console.log("       TASK 3: PASS OR FAIL                 ");
console.log("============================================");

for (let i = 0; i < students.length; i++) {
  const student = students[i];
  const avg = calculateAverage(student.scores);
  const status = avg >= 50 ? "PASS" : "FAIL";
  console.log(`${student.name} - ${status}`);
}

// ─── Task 4: Find the Best Student ────────────────────────────────────────────

console.log("\n============================================");
console.log("       TASK 4: BEST STUDENT                 ");
console.log("============================================");

let bestStudent = students[0];
let bestAverage = calculateAverage(students[0].scores);

for (let i = 1; i < students.length; i++) {
  const avg = calculateAverage(students[i].scores);
  if (avg > bestAverage) {
    bestAverage = avg;
    bestStudent = students[i];
  }
}

console.log("Best Student:");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${bestAverage.toFixed(2)}`);
console.log("============================================");
