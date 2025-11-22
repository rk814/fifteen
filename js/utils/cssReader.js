import {LEVELS} from "../init.js";

export function readColorsFormCSS() {
    const root = document.documentElement
    const style = window.getComputedStyle(root)

    LEVELS.easy.color = style.getPropertyValue("--easy-color").trim()
    LEVELS.medium.color = style.getPropertyValue("--medium-color").trim()
    LEVELS.hard.color = style.getPropertyValue("--hard-color").trim()
}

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