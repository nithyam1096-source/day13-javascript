const employeeBody = document.getElementById("employeeBody");
const addBtn = document.getElementById("addBtn");

async function fetchEmployees() {
  const response = await fetch("employees.json");
  const employees = await response.json();
  displayEmployees(employees);
}

// Display employees in the table
function displayEmployees(employees) {
  employeeBody.innerHTML = "";
  employees.forEach((emp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.position}</td>
      <td>${emp.department}</td>
      <td><button onclick="deleteEmployee(${index})">Delete</button></td>
    `;
    employeeBody.appendChild(row);
  });

  // Save to localStorage so changes persist in browser
  localStorage.setItem("employees", JSON.stringify(employees));
}

// Load from localStorage or fetch from JSON
function loadEmployees() {
  const stored = localStorage.getItem("employees");
  if (stored) {
    displayEmployees(JSON.parse(stored));
  } else {
    fetchEmployees();
  }
}

// Add new employee
addBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const position = document.getElementById("position").value.trim();
  const department = document.getElementById("department").value.trim();

  if (!name || !position || !department) {
    alert("Please fill all fields!");
    return;
  }

  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  const newEmployee = {
    id: employees.length ? employees[employees.length - 1].id + 1 : 1,
    name,
    position,
    department,
  };

  employees.push(newEmployee);
  displayEmployees(employees);

  // Clear inputs
  document.getElementById("name").value = "";
  document.getElementById("position").value = "";
  document.getElementById("department").value = "";
});

// Delete employee
function deleteEmployee(index) {
  const employees = JSON.parse(localStorage.getItem("employees")) || [];
  employees.splice(index, 1);
  displayEmployees(employees);
}

// Initialize on page load
loadEmployees();
