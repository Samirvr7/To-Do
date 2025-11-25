document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
    const text = document.getElementById("taskInput").value.trim();
    const category = document.getElementById("category").value;
    const deadline = document.getElementById("deadline").value;

    if (text === "") {
        alert("Enter a task.");
        return;
    }

    createTask(text, category, deadline);

    document.getElementById("taskInput").value = "";
    document.getElementById("deadline").value = "";
}

function getDeadlineStatus(deadline) {
    if (!deadline) return "";

    const today = new Date();
    const taskDate = new Date(deadline);
    const diff = (taskDate - today) / (1000 * 3600 * 24);

    if (diff < 0) return "expired";     // Already past
    if (diff <= 2) return "soon";       // 1–2 days left
    return "upcoming";                 // More days left
}

function createTask(text, category, deadline) {
    const li = document.createElement("li");

    const categoryClass = category.toLowerCase();
    const deadlineStatus = getDeadlineStatus(deadline);

    li.innerHTML = `
        <span class="category-tag ${categoryClass}">${category}</span>
        <span class="text">${text}</span>

        ${
            deadline
            ? `<span class="deadline ${deadlineStatus}">
                Deadline: ${deadline}
              </span>`
            : ""
        }

        <div class="options">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    // Mark completed
    li.addEventListener("click", function (e) {
        if (e.target.tagName === "BUTTON") return;
        li.classList.toggle("completed");
    });

    // Delete
    li.querySelector(".delete-btn").addEventListener("click", () => li.remove());

    // Edit
    li.querySelector(".edit-btn").addEventListener("click", () => {
        const newText = prompt("Edit task:", text);
        if (newText) li.querySelector(".text").innerText = newText;
    });

    document.getElementById("taskList").appendChild(li);
}
