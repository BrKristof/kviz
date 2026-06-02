import { QuizManager } from "./quizManager.js"

class View{

    /**
     * @type {QuizManager}
     */
    #manager

    /**
     * @type {HTMLDivElement}
     */
    #container

    /**
     * 
     * @param {QuizManager} manager 
     */
    constructor(manager){
        this.#container = document.createElement('div')
        this.#manager = manager

        this.#manager.nextQuestionCallback = (questionView) => {
            this.#container.innerHTML = ""

            const questionDiv = document.createElement("div")
            questionDiv.classList.add('question')

            const questionSpan = document.createElement("span")
            questionSpan.textContent = questionView.question
            questionDiv.appendChild(questionSpan)

            const answerDiv = document.createElement('div')
            answerDiv.classList.add('answers')

            for(let i = 0; questionView.answers.length > i; i++){
                const button = document.createElement("button")
                button.innerText = questionView.answers[i]

                button.addEventListener('click', () => {
                    this.#manager.nextQuestion(questionView.answers[i])
                })

                answerDiv.appendChild(button)
            }

            this.#container.appendChild(questionDiv)
            this.#container.appendChild(answerDiv)
        }

        this.#manager.finishResultCallback = (result) => {
            this.#container.innerHTML = ""

            const resultDiv = document.createElement('div')
            resultDiv.classList.add('result')
            resultDiv.innerText = result
            this.#container.appendChild(resultDiv)
        }




    }

    appendTo(parent){
        parent.appendChild(this.#container)
    }

}

export {View}