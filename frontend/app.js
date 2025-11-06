const inputBox = document.getElementById('input_box');
const listBox = document.getElementById('list_container');
const API_URL = 'http://localhost:5000/tasks';

async function addTask() {
    if (inputBox.value === '') {
        alert('Your task must be not empty!');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: inputBox.value,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error('Failed to add task');
        }

        const newTask = await response.json();
        renderTask(newTask);
        inputBox.value = '';
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to add task');
    }
}

function renderTask(task) {
    const li = document.createElement('li');
    li.textContent = task.text;
    li.dataset.id = task.id;
    
    if (task.completed) {
        li.classList.add('checked');
    }
    
    const span = document.createElement('span');
    span.textContent = '×';
    li.appendChild(span);
    listBox.appendChild(li);
}

listBox.addEventListener('click', async (event) => {
    const li = event.target.closest('li');
    if (!li) return;
    
    const taskId = li.dataset.id;
    
    if (event.target.tagName === 'LI') {
        const isChecked = li.classList.toggle('checked');
        
        try {
            await fetch(`${API_URL}/${taskId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    completed: isChecked
                })
            });
        } catch (error) {
            console.error('Error:', error);
            li.classList.toggle('checked'); // Revert if failed
        }
        
    } else if (event.target.tagName === 'SPAN') {
        try {
            const response = await fetch(`${API_URL}/${taskId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                li.remove();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    }
});

async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Failed to load tasks');
        }
        const tasks = await response.json();
        listBox.innerHTML = '';
        tasks.forEach(task => renderTask(task));
    } catch (error) {
        console.error('Error:', error);
    }
}

// Завантажуємо задачі при завантаженні сторінки
document.addEventListener('DOMContentLoaded', loadTasks);