// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

// 1. Validation + if / else if / else chain (highest score first)
if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
  console.log("Invalid score: must be between 0 and 100.");
} else {
  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  // 2. Ternary operator for pass/fail (passing score: 51)
  const status = score >= 51 ? "passed" : "not passed";

  // 3. switch statement with break and default for short message
  let message;
  switch (grade) {
    case "A":
      message = "Excellent work!";
      break;
    case "B":
      message = "Great job!";
      break;
    case "C":
      message = "Good effort.";
      break;
    case "D":
      message = "Fair, room to improve.";
      break;
    case "E":
      message = "Barely passed.";
      break;
    case "F":
      message = "Needs retake.";
      break;
    default:
      message = "Unknown grade.";
      break;
  }

  console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | ${message}`);
}