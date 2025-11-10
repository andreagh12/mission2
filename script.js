// Declare variables using let and const
let tasks = [];
const taskList = document.getElementById("taskList");
const progressDisplay = document.getElementById("progress");

// Function to add a task
function addTask() {
  const input = document.getElementById("taskInput");
  const taskName = input.value.trim();

  if (taskName !== "") {
    tasks.push({ name: taskName, completed: false });
    console.log(`Task added: "${taskName}"`);
    input.value = "";
    displayTasks();
  } else {
    alert("Please enter a task!");
  }
}

// Function to display tasks
function displayTasks() {
  taskList.innerHTML = "";
  let completedCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement("li");

    // Task name span
    const taskNameSpan = document.createElement("span");
    taskNameSpan.textContent = task.name;
    li.appendChild(taskNameSpan);

    // Apply completed style
    if (task.completed) li.classList.add("completed");

    // Done/Undo button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = task.completed ? "Undo" : "Done";
    doneBtn.onclick = () => toggleTask(i);

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.backgroundColor = "#9e9e9e";
    removeBtn.onclick = () => removeTask(i);

    // Button container
    const btnContainer = document.createElement("div");
    btnContainer.appendChild(doneBtn);
    btnContainer.appendChild(removeBtn);

    // Append elements
    li.appendChild(btnContainer);
    taskList.appendChild(li);

    if (task.completed) completedCount++;
  }

  // Update progress
  const progressPercent =
    tasks.length > 0 ? (completedCount / tasks.length) * 100 : 0;
  progressDisplay.textContent =
    progressPercent === 100
      ? "🎉 All tasks completed! Ready for the big day!"
      : `Progress: ${progressPercent.toFixed(0)}%`;
}

// Toggle completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  console.log(
    `Task toggled: "${tasks[index].name}", Completed: ${tasks[index].completed}`
  );
  displayTasks();
}

// Remove task
function removeTask(index) {
  console.log(`Task removed: "${tasks[index].name}"`);
  tasks.splice(index, 1);
  displayTasks();
}

// Event listener for Add button
document.getElementById("addTaskBtn").addEventListener("click", addTask);
