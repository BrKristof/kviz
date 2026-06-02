import { CardArea } from "./cardArea.js"
import { ResultArea } from "./resultArea.js"
import {SelectManager} from "./selectManager.js"
class ViewElement{

    /**
     * @type {SelectManager}
     */
    #manager

    /**
     * @type {HTMLDivElement}
     */
    #container

    /**
     * 
     * @param {SelectManager} manager 
     */
    constructor(manager){
        this.#container = document.createElement('div')
        this.#manager = manager

        const header = document.createElement('h2')
        header.innerText = "Igaz vagy Hamis"
        this.#container.appendChild(header)

        const playArea = document.createElement("div")
        this.#container.appendChild(playArea)

        manager.nextQuestionCallback = (questionData) => {
            const cardArea = new CardArea(manager,questionData)
            cardArea.replaceContent(playArea)
        }

        manager.finishCallback = (results) => {
            const resultArea = new ResultArea(manager,results)
            resultArea.replaceContent(playArea)
        }
        

    }

    /**
     * 
     * @param {HTMLElement} parent 
     */
    appendTo(parent){
        parent.appendChild(this.#container)
    }
}

export {ViewElement}