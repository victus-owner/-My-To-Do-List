// Get references
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks when page starts
window.addEventListener("DOMContentLoaded", () => {
  taskList.innerHTML = localStorage.getItem("tasks") || "";

  // Re-attach delete button events
  document.querySelectorAll(".delete").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.remove();
      saveTasks();
    });
  });

  // Complete buttons
  document.querySelectorAll(".complete").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const span = btn.parentElement.querySelector("span");
      if (span) span.classList.toggle("completed");
      saveTasks();
    });
  });
});

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("write something");
  } else {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = taskText;

    li.appendChild(span);
    taskList.appendChild(li);

    //Time

    const time = document.createElement("small");
    const now = new Date();
    time.textContent = now.toLocaleString(); // shows date & time
    time.className = "task-time";
    li.appendChild(time);

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.className = "complete";
    li.appendChild(completeBtn);

    // Add complete functionality
    completeBtn.addEventListener("click", function () {
      span.classList.toggle("completed"); // toggle strikethrough
      saveTasks(); // keep state in localStorage
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "✖";
    delBtn.className = "delete";
    li.appendChild(delBtn);

    delBtn.addEventListener("click", () => {
      taskList.removeChild(li);
      saveTasks();
    });

    saveTasks();
  }
  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Filter buttons
const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const completedBtn = document.getElementById("completed");

allBtn.addEventListener("click", () => {
  const allTask = document.querySelectorAll("#taskList li");
  if (allTask.length === 0) {
    alert("No task is there");
  } else {
    allTask.forEach((li) => {
      li.style.display = "flex";
    });
  }
});

activeBtn.addEventListener("click", () => {
  document.querySelectorAll("#taskList li").forEach((li) => {
    if (li.querySelector("span").classList.contains("completed")) {
      li.style.display = "none"; // hide completed
    } else {
      li.style.display = "flex"; // show active
    }
  });
});

completedBtn.addEventListener("click", () => {
  document.querySelectorAll("#taskList li").forEach((li) => {
    if (li.querySelector("span").classList.contains("completed")) {
      li.style.display = "flex"; // show only completed
    } else {
      li.style.display = "none"; // hide active
    }
  });
});
