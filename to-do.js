document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.getElementById("task-input");
    const dateInput = document.getElementById("date-input");
    const timeInput = document.getElementById("time-input");
    const addTaskButton = document.getElementById("add-task-button");
    const taskList = document.querySelector(".task-list");

    //  Function: Task add karna
    function addTask() {
        const taskText = taskInput.value.trim();
        const taskDate = dateInput.value;
        const taskTime = timeInput.value;

        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }

        const listItem = document.createElement("li");
        listItem.classList.add("task-item");

        listItem.innerHTML = `
            <span class="task-text">${taskText} - <small>${taskDate} ${taskTime}</small></span>
            <div class="task-actions">
                <button class="complete-btn"><i class="fas fa-check"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `;

        taskList.appendChild(listItem);

        taskInput.value = "";
        dateInput.value = "";
        timeInput.value = "";

        //  Task complete karne ka function
        listItem.querySelector(".complete-btn").addEventListener("click", function () {
            listItem.classList.toggle("completed");
        });

        //  Task delete karne ka function
        listItem.querySelector(".delete-btn").addEventListener("click", function () {
            listItem.remove();
        });
    }

    //  Add task button click event
    addTaskButton.addEventListener("click", addTask);

    //  "Enter" key press pe bhi task add ho
    taskInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            addTask();
        }
    });
});
