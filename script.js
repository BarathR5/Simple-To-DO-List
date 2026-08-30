var ul = document.getElementById("task-list");
var input = document.getElementById("task-input");

function add() {
  var taskText = input.value.trim();

  // Don't add empty tasks
  if (taskText === "") {
    return;
  }

  var listItem = document.createElement("li");

  var span = document.createElement("span");
  span.textContent = taskText;

  var buttonGroup = document.createElement("div");
  buttonGroup.className = "task-buttons";
  buttonGroup.innerHTML =
    "<button class='complete-btn' onclick='completeTask(event)'>DONE</button>" +
    "<button class='delete-btn' onclick='deleteTask(event)'>DELETE</button>";

  listItem.appendChild(span);
  listItem.appendChild(buttonGroup);
  ul.appendChild(listItem);

  input.value = "";
  input.focus();
}

function deleteTask(event) {
  event.target.closest("li").remove();
}

function completeTask(event) {
  var listItem = event.target.closest("li");
  listItem.classList.toggle("completed");
}

// Allow pressing Enter to add a task
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    add();
  }
});