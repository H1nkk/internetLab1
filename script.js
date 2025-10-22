let x;
let sameLevelButton;

class storageCell {

    constructor(name) {
        this.name = name;
        this.memory = Array();
    }
}

let storage = new storageCell();

function addLI(number, name) {
    let currentStorageLevel = storage;
    let indexes = number.split(".");
    if (indexes[indexes.length - 1] === '') {
        indexes.pop();
    }
    let i;
    console.log(indexes);
    for (i = 0; i < indexes.length - 1; i++) {
        var index = indexes[i];
        console.log(index);

        var ind = index - 1;
        currentStorageLevel = currentStorageLevel.memory[indexes[ind]];
    }

    let newStorageCell = new storageCell(name);
    currentStorageLevel.memory.splice(indexes[i] - 1, 0, newStorageCell);

    console.log(storage);
}

function refresh() {

}

function sameLevelButtonClick() {
    let liNumber = document.getElementById("li-number").value;
    let targetli = document.getElementById(liNumber);
    let valid = true;

    if (targetli == null || targetli.tagName != "LI") {
        valid = false;
    }

    if (!valid) {
        liNumber += ".";
        targetli = document.getElementById(liNumber);
        let valid2 = true;
        if (targetli == null || targetli.tagName != "LI") {
            valid2 = false;
        }
        if (valid2) valid = true;
    }

    if (!valid) {
        alert("Invalid list number");
        return;
    }

    let liText = document.getElementById("li-text").value;
    
    addLI(liNumber, liText);

    // document.getElementById("li-number").value = "";
    // document.getElementById("li-text").value = "";

    refresh();
}

window.addEventListener('DOMContentLoaded', function() {
    let firstLI = new storageCell("Starting item");
    storage = firstLI;
    console.log(storage);

    sameLevelButton = document.getElementById("same-level-button");
    sameLevelButton.onclick = sameLevelButtonClick;

})

