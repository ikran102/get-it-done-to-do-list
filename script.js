// --- 1. Get Elements ---
const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const dateTimeDisplay = document.getElementById('date-time-display');

// Get references to all three task lists
const todoList = document.getElementById('todo-list');
const progressList = document.getElementById('progress-list');
const completedList = document.getElementById('completed-list');


// --- Helper Function: Task Interaction ---
function attachTaskListeners(listItem) {
    // 1. Move Task to Next Column (Click on the card)
    listItem.addEventListener('click', function(event) {
        
        // --- FIX: Prevent movement when clicking controls (X button or Checkbox)
        if (event.target.closest('.delete-btn') || event.target.classList.contains('task-checkbox')) {
             return; 
        }

        const currentList = listItem.parentElement;

        if (currentList === todoList) {
            progressList.appendChild(listItem); // Move to In Progress
        } else if (currentList === progressList) {
            completedList.appendChild(listItem); // Move to Completed
        } else if (currentList === completedList) {
            // Cycle back to To-Do 
            todoList.appendChild(listItem); 
            // When moved back, uncheck it visually
            listItem.classList.remove('checked');
            listItem.querySelector('.task-checkbox').checked = false;
        }
    });

    // 2. Delete the Task (Click on the 'X' button)
    const deleteBtn = listItem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        listItem.remove();
    });

    // 3. Handle Checkbox Click (Toggles visual completion status)
    const checkbox = listItem.querySelector('.task-checkbox');
    checkbox.addEventListener('change', function(event) { 
        // Stop the click from bubbling up and moving the parent card
        event.stopPropagation(); 
        
        // Use the 'checked' class to trigger the strike-through CSS
        listItem.classList.toggle('checked', checkbox.checked);
    });
}


// --- 2. Main Function to Add a Task ---
function addTask() {
    const taskText = taskInput.value.trim(); 

    if (taskText === "") {
        alert("Please enter a task!");
        return; 
    }

    // A. Create the main list item (Task Card)
    const listItem = document.createElement('li');
    listItem.classList.add('task-card');

    // B. Task Header Container (holds checkbox and text)
    const taskHeader = document.createElement('div');
    taskHeader.classList.add('task-header');

    // C. Checkbox Element 
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('task-checkbox');

    // D. Task Text
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    taskSpan.classList.add('task-text');

    // E. Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.classList.add('delete-btn');

    // F. Assemble: [Checkbox] + [Task Text] inside the Header
    taskHeader.appendChild(checkbox);
    taskHeader.appendChild(taskSpan);

    // G. Assemble the <li>: [Header] + [Delete Button]
    listItem.appendChild(taskHeader);
    listItem.appendChild(deleteBtn);

    // Attach the functionality (move/delete/check)
    attachTaskListeners(listItem);

    // New tasks always start in the 'To Do' column
    todoList.appendChild(listItem);

    // H. Clear input and focus
    taskInput.value = '';
    taskInput.focus();
}


// --- 3. Attach Input Event Listeners (The missing link!) ---

// 1. Add task when the button is clicked
addButton.addEventListener('click', addTask); // <--- THIS ENSURES THE BUTTON WORKS!

// 2. Add task when the Enter key is pressed
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        addTask();
    }
});


// --- 4. Feature: Real-Time Clock and Date ---
function updateDateTime() {
    const now = new Date(); 

    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };

    const dateString = now.toLocaleDateString(undefined, dateOptions);
    const timeString = now.toLocaleTimeString(undefined, timeOptions);
    
    dateTimeDisplay.textContent = `${timeString} | ${dateString}`;
}

// Initial calls and interval setup
updateDateTime();
setInterval(updateDateTime, 1000);