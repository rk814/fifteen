export class CurrentLevel {
    constructor(levels) {
        this._levels = levels
    }

    set(name){
        if (!(name in this._levels)){
            throw new Error("No such level found")
        }
        this.value = this._levels[name]
    }

    get id() {
        return this.value?.id
    }

    get boardSize() {
        return this.value?.boardSize
    }

    // todo remove
    get color() {
        return this.value?.color
    }
}