let dimension = 16;

const container = document.querySelector(".container");

const dimensionBtn = document.querySelector("#dimension-btn");
dimensionBtn.addEventListener('click',updateDimension);

const resetBtn = document.querySelector("#reset-btn");
resetBtn.addEventListener('click',resetSketch);

function resetSketch(e){
    destroyGrid();
    generateGrid(dimension);
}

function destroyGrid(){
    while (container.hasChildNodes()) {
        container.removeChild(container.firstChild);
    }
}

function updateDimension(e){
    dimension = prompt("Enter the number of squares per side : (Max : 100)", 16);
    dimension = Math.min(dimension,100);

    destroyGrid();

    generateGrid(dimension);
}

function generateGrid(nb){
    for(let i = 0 ; i < nb ; i++){
        const row = document.createElement("div");
        row.className = "row";
        for(let j = 0 ; j < nb ; j++){
            const square = document.createElement("div");
            square.className = "square";
            square.addEventListener('mouseenter',squareVisited);
            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

function squareVisited(e){
    e.target.classList.add("visited");
}

generateGrid(dimension);