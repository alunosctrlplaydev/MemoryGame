class CardManager{
    flippedCards = new Set();
    urlFactory;

    constructor(factory){
        this.urlFactory = factory;
    }

    
    generateCard(heroNumber){}
    
    onClick(event){
        this.flip(event.Target);
    }
    
    flip(cardNode){}

    unFlip(cardNode){}

    disable(cardNode){}
}


