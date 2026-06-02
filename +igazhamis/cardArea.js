import { PlayArea } from "./playArea.js";

class CardArea extends PlayArea{

    constructor(manager,questionData){
        super(manager)

        const text = document.createElement('p')
        text.innerText = ""
        this.div.appendChild(text)

        const tButton = document.createElement('button')
        tButton.innerText= questionData.question
        tButton.classList.add('card-true')
        tButton.addEventListener('click', () => {
            this.manager.nextQuestion(true)
        })

        const fButton = document.createElement('button')
        fButton.innerText= questionData.question
        fButton.classList.add('card-false')
        fButton.addEventListener('click', () => {
            this.manager.nextQuestion(false)
        })

        this.div.appendChild(tButton)
        this.div.appendChild(fButton)

    }
}

export {CardArea}