// 1. Define the 5 rows of data
const employeeData = [
  { name: "John Doe", role: "Software Engineer", department: "Engineering", status: "Active" },
  { name: "Jane Smith", role: "Project Manager", department: "Operations", status: "Active" },
  { name: "Sam Johnson", role: "Data Analyst", department: "Data", status: "On Leave" },
  { name: "Lisa Wong", role: "UX Designer", department: "Design", status: "Active" },
  { name: "Paul Miller", role: "HR Specialist", department: "Human Resources", status: "Active" }
];

// 2. Find the table body in the HTML where we want to put the data
const tableBody = document.getElementById("tableBody");

// 3. Loop through the data and create the HTML rows
employeeData.forEach(employee => {
  // Create a new row element (<tr>)
  const row = document.createElement("tr");

  // Fill the row with data cells (<td>) using our object data
  row.innerHTML = `
    <td>${employee.name}</td>
    <td>${employee.role}</td>
    <td>${employee.department}</td>
    <td>${employee.status}</td>
  `;

  // Add the newly built row to the table body on the page
  tableBody.appendChild(row);
});