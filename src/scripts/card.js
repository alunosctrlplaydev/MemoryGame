//Class to manage card creation and actions
class CardManager {
    // Attributes
    flippedCards = new Set();
    urlFactory;

    //  Constructor
    constructor(factory) {
        this.urlFactory = factory;
    }

    // Generate new card based in the hero number
    gen(heroNumber) {
        // Get reference to the template and clone it's contents
        let template = document.getElementById("cardTemplate");
        let clone = template.content.cloneNode(true);

        // Get reference to the image element
        let img = clone.querySelector('img');

        //Change the source of the image
        img.setAttribute('src', this.urlFactory(heroNumber));

        // Handle card clicks
        clone.children[0].addEventListener('click',
            event => this.onClick(event)
        );
        
        return clone; // Return the modified clone
    }
    //Handle click events
    onClick(event) {
        if(this.flippedCards.size >= 2 ){
            this.endTurn();
        }else{
            this.flip(event.target);
        }
    }

    //Change card state

    //Flip the received card
    flip(cardNode) {
        cardNode.children[0].classList.add('selected');
        // Add the card to the set for checking later
        this.flippedCards.add(cardNode);
    }

    //Unflip the received card
    unFlip(cardNode) {
        cardNode.children[0].classList.remove('selected');
    }

    //Set received card as matched
    disable(cardNode) {
        cardNode.children[0].classList.add('matched');
        this.unFlip(cardNode);
    }
    
    check(){
        let urls = [...this.flippedCards].map((card)=>{
            return card.querySelector('img').src;
        })
        return urls[0] == urls[1];
    }
    
    endTurn(){
        let handler = this.check() ? (card)=>this.disable(card): this.unFlip;
        this.flippedCards.forEach(handler);
        this.flippedCards.clear();
    }   
}




