let cont = document.querySelector("#container");
let drag = false;
cont.addEventListener("mousedown", ()=>{drag=true;});
cont.addEventListener("mouseup", ()=>{drag=false;});
let gridSize = 256;
function findWidth(gridSize){
    let boxNum = Math.sqrt(gridSize);
    let boxW = 100/boxNum;
    let out = `calc(${boxW}%)`;
    return out;
}
let boxes = "calc(6.25%)";
console.log(boxes);
let gridArr = new Array(gridSize);

function makeGrid(boxes){
for(let i=0;i<gridSize;i++){
    gridArr[i] =document.createElement("div");
    gridArr[i].style.width = boxes;
    gridArr[i].style.aspectRatio = "1 / 1";
    gridArr[i].addEventListener("mouseover", ()=>{if(drag){gridArr[i].style.backgroundColor = "blue"}});
    cont.appendChild(gridArr[i]);
}}

makeGrid(boxes);

function clearGrid(){
    while(container.lastChild){
        container.removeChild(container.lastChild);
    }
}

let newGrid = document.querySelector("#newGrid");
newGrid.addEventListener("click", ()=>{clearGrid();
    gridSize = prompt("How many boxes per side? Max 100");
    while(gridSize<=0 || gridSize>100){
        gridSize = prompt("How many boxes per side? Max 100");
    }
    gridSize = gridSize * gridSize;
    makeGrid(findWidth(gridSize));});