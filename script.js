
const container = document.querySelector(".container");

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

generateGrid(20);