let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21)+30; //30-50
let topZ = 1;

document.querySelector('#add').onclick = addSquare;
document.querySelector("#change").onclick = changeColors;

window.onload = function () {
    let squareCount = parseInt(Math.random() * 21) + 30; // 30-50
    for (let i = 0; i < squareCount; i++) {
        addSquare();
    }
};



function addSquare() {
    let size = parseInt(Math.random() * 11) + 45; // 45-55
    let square = document.createElement("div");
    square.className = "square";
    square.style.width = size + "px";
    square.style.height = size + "px";
    square.style.backgroundColor = getRandomColor();
    square.style.top = parseInt(Math.random() * (300 - size)) + "px";
    square.style.left = parseInt(Math.random() * (700 - size)) + "px";
    square.onclick = clickSquare;
    squareArea.append(square);
}


for(let i = 0; i < squareCount; i++){
    addSquare();
}

function getRandomColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color="#";
    //Do something to make a random value????
    for(let i = 0;i <6;i++){
        let position = parseInt(Math.random()*
        possibleLetters.length)
        color+=possibleLetters.charAt(position);
    }
    return color;
}

function changeColors() {
    let squares = document.querySelectorAll(".square");
    for (let square of squares) {
        square.style.backgroundColor = getRandomColor();
    }
}

function clickSquare() {
    if (this.style.zIndex == topZ) {
        this.remove();
    } else {
        topZ++;
        this.style.zIndex = topZ;
    }
}