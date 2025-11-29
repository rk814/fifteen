// todo move this logic to css
// export function readColorsFormCSS() {
//     const root = document.documentElement
//     const style = window.getComputedStyle(root)
//
//     for (const level of Object.keys(LEVELS)) {
//         LEVELS[level].color = style.getPropertyValue(`--${LEVELS[level].id}-color`).trim()
//     }
// }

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