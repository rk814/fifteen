export class Position {
    #x
    #y

    constructor(x, y) {
        this.#x = x
        this.#y = y
    }

    static fromElementStyle(element){
        return new Position(parseInt(element.style.left), parseInt(element.style.top))
    }

    get x() {
        return this.#x
    }

    get y() {
        return this.#y
    }

    get length() {
        return Math.sqrt(Math.pow(this.#x, 2) + Math.pow(this.#y, 2))
    }

    asArray() {
        return [this.#x, this.#y]
    }

    compareTo(other) {
        this.#validateClass(other);
        if (this.#y > other.y || (this.#y === other.y && this.#x > other.x)) {
            return 1
        }
        if (this.#y < other.y || (this.#y === other.y && this.#x < other.x)) {
            return -1
        }
        return 0
    }

    subtract(other) {
        this.#validateClass(other)
        return new Position(this.#x - other.x, this.#y - other.y)
    }

    #validateClass(other) {
        if (!(other instanceof Position)) {
            throw new Error("This is not instance of Position")
        }
    }
}