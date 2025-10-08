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

    fill(numCards){}

    addCard(card){}
}
