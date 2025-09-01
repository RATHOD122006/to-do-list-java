const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

let students = [];
let id = 1;

// Add Student
studentForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const student = {
    id: id++,
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    grade: document.getElementById("grade").value,
    status: "Pending"
  };

  students.push(student);
  renderStudents();
  studentForm.reset();
});

// Render Student Table
function renderStudents() {
  studentTable.innerHTML = "";
  students.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.grade}</td>
      <td class="status ${student.status === "Passed" ? "passed" : "pending"}">
        ${student.status}
      </td>
      <td>
        <button class="action-btn pass-btn" onclick="markPassed(${student.id})">✔ Pass</button>
        <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">✖ Delete</button>
      </td>
    `;

    studentTable.appendChild(row);
  });
}

// Mark as Passed
function markPassed(id) {
  students = students.map(student =>
    student.id === id ? { ...student, status: "Passed" } : student
  );
  renderStudents();
}

// Delete Student
function deleteStudent(id) {
  students = students.filter(student => student.id !== id);
  renderStudents();
}
