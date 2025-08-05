function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="deleteTask(this)">Delete</button>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function toggleComplete(span) {
  span.parentElement.classList.toggle("completed");
}

function deleteTask(button) {
  button.parentElement.remove();
}

function changeListType() {
  const selectedType = document.querySelector('input[name="listType"]:checked').value;
  const oldList = document.getElementById("taskList");


  const newList = document.createElement(selectedType);
  newList.id = "taskList";

  while (oldList.firstChild) {
    newList.appendChild(oldList.firstChild);
  }

  document.getElementById("listContainer").replaceChild(newList, oldList);
}