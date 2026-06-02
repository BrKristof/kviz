/**
 * @callback NextQuestionCallback
 * @param {QuestionType}
 * @returns {void}
 */

/**
 * @callback FinishResultCallback
 * @param {}
 */


class SelectManager{

    /**
     * @type {number}
     */
    #questionNumber

    /**
     * @type {QuestionType[]}
     */
    #questions

    /**
     * @type {boolean[]}
     */
    #questionAnswers

    /**
     * @type {}
     */
    #nextQuestionCallback

    /**
     * @type {}
     */
    #finishCallback

    /**
     * 
     * @param {QuestionType[]} questions 
     */
    constructor(questions){
        this.#questions = questions
        this.#questionNumber = 0
        this.#questionAnswers = []
        

    }

    play(){
        if(this.#nextQuestionCallback && this.#questions.length > 0){
            this.#nextQuestionCallback(this.#questions[this.#questionNumber])
        }
    }

    reset(){
        this.#questionNumber = 0
        this.#questionAnswers = []
        this.play()
    }

    /**
     * 
     * @param {boolean} answer
     * @returns {void} 
     */
    nextQuestion(answer){
        this.#questionAnswers.push(answer)
        this.#questionNumber++

        if(this.#questionNumber < this.#questions.length){
            this.#nextQuestionCallback(this.#questions[this.#questionNumber])
        }
        else{
            const results = []
            for(let i =0;this.#questions.length >i; i++){
                const result = {
                    question: this.#questions[i].question,
                    selected: this.#questionAnswers[i],
                    rightAnswer: this.#questions[i].valid

                }
                results.push(result)
            }
            this.#finishCallback(results)
        }
    }

    set nextQuestionCallback(value) {  
        this.#nextQuestionCallback = value
    }

    set finishCallback(value){
        this.#finishCallback = value
    }
}

export {SelectManager}