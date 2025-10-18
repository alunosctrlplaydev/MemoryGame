class BoardMananer{
    cardManager;
    numImgs;
    node;
    curNumCards;


    constructor(id, numImgs, cardManager){
        this.node = document.getElementById(id);
        this.numImgs = numImgs;
        this.cardManager = cardManager;
    }


    clear(){
        this.node.innerHTML = '';
    }


    fill(numCards){
        if(numCards > this.numImgs * 2){
            console.error("Not enough images to fill the board");
            numCards = this.numImgs * 2;
        }
        this.clear();
        this.addCard(this.cardManager.generateCard(1));
    }


    addCard(card){
        this.node.appendChild(card);
    }
}



