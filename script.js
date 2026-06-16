"use strict";

// stores every name added since the beginning
const names = [];

const nameInput = document.getElementById("nameInput");
const nameList = document.getElementById("nameList");
const messageEl = document.getElementById("message");

// adds the typed name and renders the sorted list.
function addName() {
    const name = nameInput.value.trim();

    messageEl.textContent = "";

    if (name === "") {
        messageEl.textContent = "Please type a name first.";
        return;
    }

    names.push(name);

    // sort ascending, case-insensitive, alphabetical order
    names.sort(function (a, b) {
        return a.toLowerCase().localeCompare(b.toLowerCase());
    });

    render();

    // clear the input and refocus for the next entry
    nameInput.value = "";
    nameInput.focus();
}

// rebuilds the displayed list from the names array.
function render() {
    nameList.innerHTML = "";
    names.forEach(function (name) {
        const li = document.createElement("li");
        li.textContent = name;
        nameList.appendChild(li);
    });
}

document.getElementById("addBtn").addEventListener("click", addName);

// allow pressing Enter to add a name
nameInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addName();
    }
});
