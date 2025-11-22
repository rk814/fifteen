import {readColorsFormCSS} from "./utils/cssReader.js"

export {LEVELS, DEFAULT_LEVEL}

// todo move it to json
const LEVELS = {
    easy: {id: "easy", boardSize: 4, color: null}, // todo name not id?
    medium: {id: "medium", boardSize: 5, color: null},
    hard: {id: "hard", boardSize: 6, color: null},
}

readColorsFormCSS()

// todo move to json
const DEFAULT_LEVEL = LEVELS.hard


// todo costume levels - different x,y ???