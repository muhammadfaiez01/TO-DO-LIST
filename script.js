let tasks = [];
let taskId = 1;

function addTask() {
  let title = document.getElementById("title").value;
  let description = document.getElementById("description").value;

  if (title === "" || description === "") {
    alert("Please fill all fields");
    return;
  }

  let task = {
    id: taskId++,
    title: title,
    description: description,
    isCompleted: false
  };

  tasks.push(task);     ;
  displayTask(task);    

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
}

function displayTask(task) {
  let taskList = document.getElementById("taskList");

  let div = document.createElement("div");
  div.className = "task"; 

  div.innerHTML = `
    <p><strong>ID:</strong> ${task.id}</p>
    <p><strong>Title:</strong> ${task.title}</p>
    <p><strong>Description:</strong> ${task.description}</p>
    <p><strong>Completed:</strong> ${task.isCompleted}</p>
  `;

  taskList.appendChild(div);
}
