function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function () {
        li.classList.toggle("completed");
    };

    let del = document.createElement("button");
    del.textContent = "❌";
    del.onclick = function (e) {
        e.stopPropagation();
        li.remove();
    };

    li.appendChild(del);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
