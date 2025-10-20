import React from "react";

const Student = () => {
  const studentsMarks = [
    { name: "Ali", marks: [85, 90, 80] },
    { name: "Sara", marks: [90, 88, 92] },
    { name: "Bilal", marks: [90, 88, 92] },
    { name: "Hina", marks: [70, 75, 80] },
  ];

  const avgOfStudents = () => {
    let sum = 0;

    for (let i = 0; i < studentsMarks[i].marks.length; i++) {
      for (let j = 0; j <= studentsMarks[i].marks.length; j++)
        sum += studentsMarks[i].marks[j];
      console.log(
        `this should ${avgOfStudents()}  ${studentsMarks[i].name}:${(
          sum / studentsMarks[i].marks.length
        ).toFixed(2)}`
      );
    }
  };

  const average = studentsMarks.map((student) => ({
    name: student.name,
    avg: student.marks.reduce((a, b) => a + b, 0) / student.marks.length,
  }));
  let highestAvg = 0;
  let highestAvgStudent = "";

  average.forEach((student) => {
    if (student.avg > highestAvg) {
      highestAvg = student.avg;
      highestAvgStudent = student.name;
    }
  });

  console.log("Average of students:", average);
  console.log(
    `Highest average: ${highestAvgStudent} with ${highestAvg.toFixed(2)}`
  );

  console.log("avg of map", average);
  console.log("avg of student", avgOfStudents);

  return (
    <div>
      <div>rty{}</div>
    </div>
  );
};
export default Student;
