class CardManager{
    flippedCards = new Set();
    urlFactory;

constructor(Factory){
    this.urlFactory = Factory
}

    
    generateCard(heroNumber){
        let template = document.getElementById("cardeTemplate");
        let clone = template.contentEditable.cloneNode(true);

        clone.children[0].addEventListener("click", event => this.onClick(event));

        return clone;
    }
    
    onClick(event){
        this.flip(event.Target);
    }
    
    flip(cardNode){
        cardNode.children[0].classList.add("selected");
        this.flippedCards.add(cardNode);
    }

    unFlip(cardNode){
        cardNode.children[0].classList.remove("selected");
    }

    disable(cardNode){
        cardNode.children[0].classList.add("matched");
        this.unFlip(cardNode);
    }
}

