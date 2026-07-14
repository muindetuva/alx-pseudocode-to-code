function summarizeStudent (name, scores) {
  if (scores.length === 0) {
    return `${name} — No scores available`;
  }

  let total = 0;

  for (const score of scores) {
    total += score;
  }

  const average = total / scores.length;
  let grade;

  if (average >= 90) {
    grade = 'A';
  } else if (average >= 80) {
    grade = 'B';
  } else if (average >= 70) {
    grade = 'C';
  } else if (average >= 60) {
    grade = 'D';
  } else {
    grade = 'F';
  }

  return `${name} — Average: ${average.toFixed(1)} — Grade: ${grade}`;
}

console.log(summarizeStudent('Alice', [88, 92, 79, 95, 85]));
console.log(summarizeStudent('Bob', [45, 52, 60, 38]));
console.log(summarizeStudent('Charlie', []));
