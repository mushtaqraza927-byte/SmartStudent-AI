export function computeCGPA(marks: { sgpa: number; credits: number; active: boolean }[]) {
  const activeSemesters = marks.filter(m => m.active && m.credits > 0);
  if (activeSemesters.length === 0) return 0;

  let totalCredits = 0;
  let totalGradePoints = 0;

  activeSemesters.forEach(sem => {
    totalCredits += sem.credits;
    totalGradePoints += (sem.sgpa * sem.credits);
  });

  return totalCredits > 0 ? Number((totalGradePoints / totalCredits).toFixed(2)) : 0;
}
