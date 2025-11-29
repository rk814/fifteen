export function popRandom(array) {
    const index = Math.random() * array.length | 0
    const [randomElement] = array.splice(index, 1)
    return randomElement
}