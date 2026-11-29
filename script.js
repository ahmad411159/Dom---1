// Task 1: Change Text Using JavaScript
let heading = document.getElementById("heading");
heading.textContent = "Welcome to JavaScript DOM";

// Task 2: Change Paragraph Text on Button Click
let paragraph = document.getElementById("para");
let button = document.getElementById("changeBtn");
button.onclick = function() {;
    paragraph.textContent = "Paragraph text changed!";
};

// Task 3: Change Background Color on Button Click
let bgButton = document.getElementById("bgBtn");
bgButton.onclick = function() {
    document.body.style.backgroundColor = "lightblue";
};

// Task 4: Show Alert Message on Button Click
let alertButton = document.getElementById("alertBtn");
alertButton.onclick = function() {
    alert("DOM is working!");
};

// Task 5: Update Text Using Input Field
let input = document.getElementById("userInput");
let updateButton = document.getElementById("updateBtn");
let output = document.getElementById("output");
updateButton.onclick = function() {
    output.textContent = input.value;
};
