// Select HTML elements
const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

// Listen for form submit
form.addEventListener("submit", function(event) {

    // Stop page refresh
    event.preventDefault();

    // Check if input is empty
    if (input.value === "") {
        alert("Please enter a task");
        return;
    }

    // Create a new li element
    const li = document.createElement("li");

    // Add task text
    li.textContent = input.value;

    // Create delete button
    const deleteButton = document.createElement("button");

    // Add text to button
    deleteButton.textContent = "Delete";

    // Add class to button
    deleteButton.classList.add("delete-btn");

    // Add button inside li
    li.appendChild(deleteButton);

    // Add li to ul
    list.appendChild(li);

    setTimeout(function() {
        
        alert("Reminder: " + li.firstChild.textContent);

}, 10000);

    // Clear input
    input.value = "";

    // Delete button event listener
    deleteButton.addEventListener("click", function() {

        li.remove();

    });

});