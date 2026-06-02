import { PlayArea } from "./playArea.js";

class ResultArea extends PlayArea{

    constructor(manager,results){
        super(manager)

        let correctCount = 0

        for(const e of results){
            const resRow = document.createElement('div')
            const isCorrect = e.selected === e.rightAnswer

            if(isCorrect){
                correctCount++
                resRow.className = 'green-bg'
                resRow.textContent = `${e.question} Helyes válasz ${e.rightAnswer ? 'igaz' : 'hamis'}`
            }
            else{
                resRow.className = "red-bg" 
                resRow.textContent = `${e.question} Helytelen válasz ${e.selected ? 'igaz' : 'hamis'}`
            }

            resRow.style.marginBottom = "15px"
            this.div.appendChild(resRow)
        }

        const scoreDisplay = document.createElement('div')
        scoreDisplay.textContent = `${results.length}/${correctCount} helyes`;
        scoreDisplay.style.margin = '20px 0';
        this.div.appendChild(scoreDisplay);

        const restartButton = document.createElement('button')
        restartButton.innerText = 'újra'
        restartButton.addEventListener('click',  () => {
            this.manager.reset()
        })
        this.div.appendChild(restartButton)

    }
}

export {ResultArea}