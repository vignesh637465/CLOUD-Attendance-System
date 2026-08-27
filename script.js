document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('addStudentForm');
    const input = document.getElementById('studentNameInput');
    const studentList = document.getElementById('studentList');
    const clearAllBtn = document.getElementById('clearAllBtn');
    
    const totalCountEl = document.getElementById('totalCount');
    const presentCountEl = document.getElementById('presentCount');
    const absentCountEl = document.getElementById('absentCount');

    // Load from local storage or initialize empty array
    let students = JSON.parse(localStorage.getItem('attendance_students')) || [];

    // Core functionality
    function renderStudents() {
        studentList.innerHTML = '';
        
        let presentCount = 0;
        let absentCount = 0;

        students.forEach((student, index) => {
            const li = document.createElement('li');
            li.className = `student-item ${student.status}`;
            
            if(student.status === 'present') presentCount++;
            if(student.status === 'absent') absentCount++;

            li.innerHTML = `
                <span class="student-name">${student.name}</span>
                <div class="actions">
                    <button class="btn-action btn-present" onclick="updateStatus(${index}, 'present')">Present</button>
                    <button class="btn-action btn-absent" onclick="updateStatus(${index}, 'absent')">Absent</button>
                    <button class="btn-delete" onclick="deleteStudent(${index})" title="Remove Student">&times;</button>
                </div>
            `;
            studentList.appendChild(li);
        });

        // Update stats
        totalCountEl.textContent = students.length;
        presentCountEl.textContent = presentCount;
        absentCountEl.textContent = absentCount;

        // Save to local storage
        localStorage.setItem('attendance_students', JSON.stringify(students));
    }

    // Add new student
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = input.value.trim();
        
        if (name) {
            students.push({
                name: name,
                status: 'none' // 'none', 'present', or 'absent'
            });
            input.value = '';
            renderStudents();
        }
    });

    // Update status (present/absent)
    window.updateStatus = (index, status) => {
        // Toggle if clicking the same status
        if (students[index].status === status) {
            students[index].status = 'none';
        } else {
            students[index].status = status;
        }
        renderStudents();
    };

    // Delete a single student
    window.deleteStudent = (index) => {
        students.splice(index, 1);
        renderStudents();
    };

    // Clear all
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to remove all students?')) {
            students = [];
            renderStudents();
        }
    });

    // Initial render
    renderStudents();
});
