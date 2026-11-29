const students = [
  {
    name: "Kaifa Shareef",
    roll: "BSM-23-26",
    project: "Intelligent Banking Operations",
    progress: 40
  },
  {
    name: "Hadisa Mariyum",
    roll: "BSM-23-18",
    project: "Pharmacy Stockout Risk Prediction",
    progress: 60
  }
];

function searchStudent() {
  const query = document
    .getElementById("search")
    .value.toLowerCase();

  const result = students.filter(student =>
    student.name.toLowerCase().includes(query) ||
    student.roll.toLowerCase().includes(query)
  );

  console.log(result);
}
