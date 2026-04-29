// API Base URL
const API_URL = '/students';

// DOM Elements
const addStudentForm = document.getElementById('addStudentForm');
const editForm = document.getElementById('editForm');
const studentBody = document.getElementById('studentBody');
const editModal = document.getElementById('editModal');
const closeBtn = document.querySelector('.close');
const loadingSpinner = document.getElementById('loadingSpinner');
const studentCountEl = document.getElementById('studentCount');
const refreshBtn = document.getElementById('refreshBtn');
const toastContainer = document.getElementById('toastContainer');

// Event Listeners
document.addEventListener('DOMContentLoaded', loadStudents);
addStudentForm.addEventListener('submit', addStudent);
editForm.addEventListener('submit', updateStudent);
closeBtn.addEventListener('click', closeEditModal);
refreshBtn.addEventListener('click', loadStudents);
window.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
});

// Toast System
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Load all students
async function loadStudents() {
    showSpinner();
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch students');
        const students = await response.json();
        displayStudents(students);
        updateDashboard(students.length);
    } catch (error) {
        console.error('Error:', error);
        showToast('Error loading student records', 'error');
    } finally {
        hideSpinner();
    }
}

// Display students in table
function displayStudents(students) {
    studentBody.innerHTML = '';
    
    if (students.length === 0) {
        studentBody.innerHTML = `
            <tr class="empty-row">
                <td colspan="5">
                    <div class="empty-state">
                        <i class="fas fa-folder-open"></i>
                        <p>No student records found. Add one to get started!</p>
                    </div>
                </td>
            </tr>`;
        return;
    }

    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${student.id}</td>
            <td>
                <div style="font-weight: 600;">${escapeHtml(student.name)}</div>
                <div style="font-size: 0.8rem; color: #64748b;">Enrolled Student</div>
            </td>
            <td><span style="color: #6366f1;">${escapeHtml(student.email)}</span></td>
            <td><span class="badge" style="background: #e0e7ff; color: #4338ca; padding: 4px 12px; border-radius: 20px; font-size: 0.85rem;">${escapeHtml(student.course)}</span></td>
            <td>
                <button class="btn-edit" title="Edit Student" onclick="openEditModal(${student.id}, '${escapeHtml(student.name)}', '${escapeHtml(student.email)}', '${escapeHtml(student.course)}')">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-delete" title="Delete Student" onclick="deleteStudent(${student.id})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        `;
        studentBody.appendChild(row);
    });
}

// Add new student
async function addStudent(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const course = document.getElementById('course').value.trim();

    const student = { name, email, course };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });
        
        const message = await response.text();
        if (response.ok) {
            showToast(message);
            addStudentForm.reset();
            loadStudents();
        } else {
            showToast(message, 'error');
        }
    } catch (error) {
        showToast('Connection failed', 'error');
    }
}

// Open edit modal
function openEditModal(id, name, email, course) {
    document.getElementById('editId').value = id;
    document.getElementById('editName').value = name;
    document.getElementById('editEmail').value = email;
    document.getElementById('editCourse').value = course;
    editModal.style.display = 'flex';
}

// Close edit modal
function closeEditModal() {
    editModal.style.display = 'none';
    editForm.reset();
}

// Update student
async function updateStudent(e) {
    e.preventDefault();
    
    const id = document.getElementById('editId').value;
    const name = document.getElementById('editName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const course = document.getElementById('editCourse').value.trim();

    const student = { id: parseInt(id), name, email, course };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student)
        });
        
        const message = await response.text();
        if (response.ok) {
            showToast(message);
            closeEditModal();
            loadStudents();
        } else {
            showToast(message, 'error');
        }
    } catch (error) {
        showToast('Update failed', 'error');
    }
}

// Delete student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to permanently delete this student record?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        const message = await response.text();
        if (response.ok) {
            showToast(message);
            loadStudents();
        } else {
            showToast(message, 'error');
        }
    } catch (error) {
        showToast('Deletion failed', 'error');
    }
}

// UI Helpers
function updateDashboard(count) {
    studentCountEl.textContent = count;
}

function showSpinner() { loadingSpinner.style.display = 'block'; }
function hideSpinner() { loadingSpinner.style.display = 'none'; }

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
