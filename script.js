let dimension = 16;
let plainColor = "rgb(28, 43, 137)";
let randomize = false;

const container = document.querySelector(".container");

const dimensionBtn = document.querySelector("#dimension-btn");
dimensionBtn.addEventListener('click',updateDimension);

const resetBtn = document.querySelector("#reset-btn");
resetBtn.addEventListener('click',resetSketch);

const randomizeBtn = document.querySelector("#randomize-btn");
randomizeBtn.addEventListener('click',(e) => {
    randomize = !randomize;
    e.target.classList.toggle("activated");
});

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
            square.addEventListener('mouseenter',visitSquare);
            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

function visitSquare(e){
    if(!e.target.classList.contains("visited")){
        e.target.classList.add("visited");
        if(randomize){
            e.target.style.backgroundColor=randomColorRGB();
        }
        else{
            e.target.style.backgroundColor=plainColor;
        }

    }
    
}

function randomColorRGB(){
    let color1 = Math.floor(Math.random()*256);
    let color2 = Math.floor(Math.random()*256);
    let color3 = Math.floor(Math.random()*256);
    const result = "rgb("+color1+","+color2+","+color3+")";
    return result;
}

generateGrid(dimension);