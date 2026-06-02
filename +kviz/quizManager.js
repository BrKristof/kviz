class QuizManager{

    /**
     * @type {number}
     */
    #currentQuestionNumber

    /**
     * @type {QuestionType[]}
     */
    #questions

    /**
     * @type {string[]}
     */
    #questionAnswers

    /**
     * @type {}
     */
    #nextQuestionCallback

    /**
     * @type {}
     */
    #finishResultCallback

    /**
     * 
     * @param {QuestionType} questions 
     */
    constructor(questions){
        this.#currentQuestionNumber = 0
        this.#questionAnswers = []
        this.#questions = questions
    }

    /**
     * @returns {void}
     */
    startQuiz(){
        if(this.#nextQuestionCallback && this.#questions.length > 0){
            this.#nextQuestionCallback(this.#questions[this.#currentQuestionNumber])
        }
    }

    /**
     * 
     * @param {string} answer
     * @returns {void} 
     */
    nextQuestion(answer){
        this.#questionAnswers.push(answer)
        this.#currentQuestionNumber++

        if(this.#currentQuestionNumber < this.#questions.length){
            this.#nextQuestionCallback(this.#questions[this.#currentQuestionNumber])
        }
        else{
            let rightNum = 0
            for (let i = 0; i < this.#questionAnswers.length; i++) {
                if (this.#questionAnswers[i] === this.#questions[i].rightAnswer) {
                    rightNum++
                }
            }
            this.#finishResultCallback(`Ennyit sikerült eltalálni: ${rightNum}/${this.#questions.length}`)
        }
    }

    /**
     * @type {}
     */
    set nextQuestionCallback(value) {this.#nextQuestionCallback = value}

    /**
     * @type {}
     */
    set finishResultCallback(value) {this.#finishResultCallback = value}

    
}

export {QuizManager}