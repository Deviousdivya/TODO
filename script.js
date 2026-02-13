// 1. Initial Load Animation
document.addEventListener("DOMContentLoaded", () => {
    gsap.to(".container", {
        duration: 1,
        opacity: 1,
        y: 0,
        ease: "elastic.out(1, 0.5)" // Bouncy entrance
    });

    gsap.from(".header", {
        duration: 1,
        opacity: 0,
        y: -20,
        delay: 0.3
    });
});

function addTask() {
    let inputField = document.getElementById("input-task");
    let taskList = document.getElementById("task-list");

    if (inputField.value.trim() === "") {
        // Shake animation for error
        gsap.to("#input-task", { x: 10, duration: 0.1, yoyo: true, repeat: 5 });
        return;
    }

    // Create Elements
    let newElement = document.createElement("li");
    
    let taskText = document.createElement("span");
    taskText.textContent = inputField.value;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // Append to LI
    newElement.appendChild(taskText);
    newElement.appendChild(deleteBtn);
    taskList.appendChild(newElement);

    // 2. Add Task Animation (Slide Up)
    gsap.from(newElement, {
        duration: 0.6,
        y: 30,       // Starts 30px lower
        opacity: 0,  // Starts invisible
        scale: 0.9,  // Starts slightly smaller
        ease: "back.out(1.7)" // Springy effect
    });

    // 3. Delete Task Animation (Slide Right)
    deleteBtn.onclick = function() {
        gsap.to(newElement, {
            duration: 0.4,
            x: 50,          // Slide right
            opacity: 0,     // Fade out
            height: 0,      // Collapse height
            margin: 0,      // Collapse margin
            padding: 0,     // Collapse padding
            onComplete: () => newElement.remove() // Remove from DOM after animation
        });
    };

    // Clear input
    inputField.value = "";
}

// Enter Key Support
document.getElementById("input-task").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});