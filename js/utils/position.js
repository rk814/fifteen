export class Position {
    #x
    #y

    constructor(x, y) {
        this.#x = x
        this.#y = y
    }

    get x() {
        return this.#x
    }

    get y() {
        return this.#y
    }

    asArray() {
        return [this.#x, this.#y]
    }

    compareTo(other) {
        if (!(other instanceof Position)) {
            throw new Error("This is not instance of Position")
        }
        if (this.#y > other.y || (this.#y === other.y && this.#x > other.x)) {
            return 1
        }
        if (this.#y < other.y || (this.#y === other.y && this.#x < other.x)) {
            return -1
        }
        return 0
    }
}