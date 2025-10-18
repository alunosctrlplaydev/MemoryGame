// Class to manage board actions
class BoardManager{
    // Attributes

    //Dependencies
    cardManager; // Object to manipulate cards inside the board

    //Dom elements
    node; // The DOM element referring to the board

    //Number
    numImgs; // Number of different images in the library
    curNumCards; // Current number of cards in the board

    // Constructor
    constructor(id, numImgs, cardManager){
        //Get the board node using the received id
        this.node = document.getElementById(id);

        //Set the other attributes
        this.numImgs = numImgs;
        this.cardManager = cardManager;
    }

    // Clear the board removing all cards
    clear(){
        this.node.innerHTML = "";
    }

    //Add the received number of cards to the board
    fill(numberCards){

        if(numberCards>2*this.numImgs){
            // Show error message
            console.error(`Error: Not enough images for ${numberCards} cards.`);
            // Adjust the numer of cards and continue the game
            numberCards = 2*this.numImgs;
        }
        numberCards=parseInt(numberCards);

        this.curNumCards = numberCards;
        
        this.clear(); // Reset the board
        this.genRamdonList(numberCards).forEach((number)=>{

            this.addCard(this.cardManager.gen(number));
        })

        this.adjustCss();
    }

    adjustCss(){
        let cols = Math.sqrt(this.curNumCards);
        let size = (100/cols - 1);
        size+='vmin';

        document.documentElement.style.setProperty("--numCols", cols);
        document.documentElement.style.setProperty("--size", size); 
    }

    check(){
        let flipped = document.getElementsByClassName('matched');
        return flipped.length >= this.curNumCards;
    }
    
    genRamdonList(size){
        let list = Array(size/2).fill().map((_,i)=>i+1);
        list = [...list,...list].sort(()=>Math.random()-0.5);
        return list;
    }

    addCard(card){
        this.node.appendChild(card);
    }
}