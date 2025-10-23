let x;
let sameLevelButton;
let nextLevelButton;


class storageCell {

    constructor(name) {
        this.name = name;
        this.memory = Array();
    }
}

let storage = new storageCell();

function addSameLevelLI(number, name) {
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
        currentStorageLevel = currentStorageLevel.memory[ind];
    }

    let newStorageCell = new storageCell(name);
    currentStorageLevel.memory.splice(indexes[i], 0, newStorageCell);

    console.log(storage);
}

function addNextLevelLI(number, name) {
    let currentStorageLevel = storage;
    let indexes = number.split(".");
    if (indexes[indexes.length - 1] === '') {
        indexes.pop();
    }
    let i;
    console.log(indexes);
    for (i = 0; i < indexes.length; i++) {
        var index = indexes[i];
        console.log(index);

        var ind = index - 1;
        currentStorageLevel = currentStorageLevel.memory[ind];
    }

    let newStorageCell = new storageCell(name);
    currentStorageLevel.memory.splice(0, 0, newStorageCell);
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
    
    console.log(liText);

    addSameLevelLI(liNumber, liText);

    // TODO                          UNCOMMENT
    // document.getElementById("li-number").value = "";
    // document.getElementById("li-text").value = "";

    refresh();
}

function nextLevelButtonClick() {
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
    
    console.log(liText);

    addNextLevelLI(liNumber, liText);

    refresh();
}

window.addEventListener('DOMContentLoaded', function() {
    let firstLI = new storageCell("Starting item");
    storage.memory.push(firstLI);
    console.log(storage);

    sameLevelButton = document.getElementById("same-level-button");
    sameLevelButton.onclick = sameLevelButtonClick;

    nextLevelButton = document.getElementById("next-level-button");
    nextLevelButton.onclick = nextLevelButtonClick;
})

function refresh() {
    var masterOl = document.getElementById("master-ol");
    masterOl.innerHTML = "";

    console.log(storage);

    for (var i = 0; i < storage.memory.length; i++) {
        var curCell = storage.memory[i];
        var newLI = document.createElement("LI");

        newLI.innerHTML = curCell.name;
        newLI.append(document.createElement("ol"));
        newLI.id = (i + 1 ) + ".";

        // console.log(masterOl);
        masterOl.append(newLI);
        iterThrough((i + 1) + ".", curCell);
    }
}

function iterThrough(curId, parentCell) {
    var masterOl = document.getElementById(curId).getElementsByTagName("ol")[0];

    masterOl.innerHTML = "";

    for (var i = 0; i < parentCell.memory.length; i++) {
        var curCell = parentCell.memory[i];
        var newLI = document.createElement("LI");

        newLI.innerHTML = curCell.name;
        newLI.append(document.createElement("ol"));
        newLI.id = curId + (i + 1) + ".";

        masterOl.append(newLI);
        iterThrough(curId + (i + 1) + ".", curCell);

    }
}
