
class PlayArea{
    #manager
    #div

    constructor(manager){
        this.#manager = manager
        this.#div = document.createElement('div')


    }

    replaceContent(parent){
        parent.innerHTML = ""
        parent.appendChild(this.#div)
    }

    get manager() {return this.#manager}
    get div() {return this.#div}
}

export {PlayArea}