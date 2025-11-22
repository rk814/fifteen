import {LEVELS} from "../init.js";

export class CurrentLevel {
    set(newLevel) {
        this.value = newLevel
    }

    setByName(name){
        if (!(name in LEVELS)){
            throw new Error("No such level found")
        }
        this.value = LEVELS[name]
    }

    get id() {
        return this.value.id
    }

    get boardSize() {
        return this.value.boardSize
    }

    get color() {
        return this.value.color
    }
}