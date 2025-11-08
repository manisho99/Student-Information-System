const form = document.getElementById('studentForm');
const tableBody = document.querySelector('#studentTable tbody');
const searchBox = document.getElementById('searchBox');
const themeToggle = document.getElementById('themeToggle');

// Modal Elements
const modal = document.getElementById('studentModal');
const closeModal = document.getElementById('closeModal');

const modalName = document.getElementById('modalName');
const modalReg = document.getElementById('modalReg');
const modalDob = document.getElementById('modalDob');
const modalDept = document.getElementById('modalDept');
const modalBranch = document.getElementById('modalBranch');
const modalSection = document.getElementById('modalSection');
const modalSubSection = document.getElementById('modalSubSection');
const modalYear = document.getElementById('modalYear');
const modalEmail = document.getElementById('modalEmail');
const modalAddress = document.getElementById('modalAddress');

let students = JSON.parse(localStorage.getItem('students')) || [];

// Sort by Registration No
function sortStudents() {
  students.sort((a, b) => a.regNo.localeCompare(b.regNo));
}

// Display
function displayStudents(filter = "") {
  sortStudents();
  tableBody.innerHTML = "";
  students
    .filter(s =>
      s.name.toLowerCase().includes(filter.toLowerCase()) ||
      s.regNo.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach((s, i) => {
      tableBody.innerHTML += `
        <tr>
          <td>${s.regNo}</td>
          <td>${s.name}</td>
          <td>${s.department}</td>
          <td>${s.branch}</td>
          <td>${s.year}</td>
          <td>${s.section}</td>
          <td>
            <button class="view-btn" onclick="viewStudent(${i})">View</button>
            <button class="delete-btn" onclick="deleteStudent(${i})">Delete</button>
          </td>
        </tr>
      `;
    });
}

// Add Student
form.addEventListener('submit', e => {
  e.preventDefault();

  const student = {
    name: document.getElementById('name').value,
    regNo: document.getElementById('regNo').value,
    dob: document.getElementById('dob').value,
    department: document.getElementById('department').value,
    branch: document.getElementById('branch').value,
    section: document.getElementById('section').value,
    subSection: document.getElementById('subSection').value || "—",
    year: document.getElementById('year').value,
    email: document.getElementById('email').value,
    address: document.getElementById('address').value
  };

  students.push(student);
  localStorage.setItem('students', JSON.stringify(students));
  form.reset();
  displayStudents();
});

// View
function viewStudent(i) {
  const s = students[i];
  modalName.textContent = s.name;
  modalReg.textContent = s.regNo;
  modalDob.textContent = s.dob;
  modalDept.textContent = s.department;
  modalBranch.textContent = s.branch;
  modalSection.textContent = s.section;
  modalSubSection.textContent = s.subSection;
  modalYear.textContent = s.year;
  modalEmail.textContent = s.email;
  modalAddress.textContent = s.address;

  modal.style.display = "block";
}

// Delete
function deleteStudent(i) {
  students.splice(i, 1);
  localStorage.setItem('students', JSON.stringify(students));
  displayStudents();
}

// Search
searchBox.addEventListener('input', e => displayStudents(e.target.value));

// Modal
closeModal.onclick = () => (modal.style.display = "none");
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

// Theme Toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem('theme', 'dark');
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem('theme', 'light');
  }
});

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = "☀️ Light Mode";
}

// Init
displayStudents();
