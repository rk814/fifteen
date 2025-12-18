export function readTileSizeFromCSS() {
    const el = document.createElement("div")
    el.className = "game-tile"
    el.style.position = 'absolute'
    el.style.visibility = 'hidden'
    document.body.appendChild(el)

    const tileSize = window.getComputedStyle(el).width;
    document.body.removeChild(el)

    return parseInt(tileSize)
}