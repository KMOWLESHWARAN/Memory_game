const container=document.getElementById("container");
const pointsDisplay = document.getElementById("points");
const movesDisplay = document.getElementById("moves");

const data= ["🍎","🍌","🍇","🍉","🍒","🥝","🍍","🍑"];
let cards=[...data,...data]; //Spread operator for making duplicates
cards.sort(() => 0.5 - Math.random()); //This line will shuffle the cards

let first=null;   //Initial values
let second=null;
let lock=false;
let points = 0;
let moves = 0;

cards.forEach(i =>{  // Loop for creating a multiple cards
    const card= document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol=i;
    card.innerText="@";
    card.addEventListener("click",flipCard);
    container.appendChild(card);
});

function flipCard(){ //Function to handle card flipping

    // if(lock) return;
    if(this.classList.contains("flipped")) return;
    this.classList.add("flipped");
    this.innerHTML=this.dataset.symbol;
    moves++;
    movesDisplay.innerText = moves;
    if(!first){
        first=this;
        return;
    }
    second=this;
    checkMatch();
}

function checkMatch(){ //Function to check if the two flipped cards match
    
    if(first.dataset.symbol === second.dataset.symbol){
        first.classList.add("matched");
        second.classList.add("matched");
        points += 10;
        pointsDisplay.innerText = points;
        resetTurn();
    }
    else{
        lock=true;
        setTimeout(() =>{
            first.classList.remove("flipped");
            second.classList.remove("flipped");
            first.innerHTML="@";
            second.innerHTML="@";
            resetTurn();
        },300);
    }
}

function resetTurn(){ //Function to reset the turn
    first=null;
    second=null;
    lock=false;
}
