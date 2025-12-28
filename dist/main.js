/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   currentLevel: () => (/* binding */ currentLevel),
/* harmony export */   startGame: () => (/* binding */ startGame)
/* harmony export */ });
/* harmony import */ var _utils_currentLevel_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2);
/* harmony import */ var _board_createBoard_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3);
/* harmony import */ var _events_gameEvents_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7);





let currentLevel


function startGame(config) {
    currentLevel = new _utils_currentLevel_js__WEBPACK_IMPORTED_MODULE_0__.CurrentLevel(config.LEVELS)
    currentLevel.set(config.DEFAULT_LEVEL)

    addEventListener('load', () => {
        ;(0,_board_createBoard_js__WEBPACK_IMPORTED_MODULE_1__.createBoard)()
        ;(0,_events_gameEvents_js__WEBPACK_IMPORTED_MODULE_2__.addGameEvents)()
    })
}


/***/ }),
/* 2 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CurrentLevel: () => (/* binding */ CurrentLevel)
/* harmony export */ });
class CurrentLevel {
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
}

/***/ }),
/* 3 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createBoard: () => (/* binding */ createBoard)
/* harmony export */ });
/* harmony import */ var _game_startGame_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _utils_cssReader_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4);
/* harmony import */ var _utils_arrayUtils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5);
/* harmony import */ var _utils_position_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6);






let container

function createBoard() {
    container = document.querySelector('.game-container')
    const tileSize = (0,_utils_cssReader_js__WEBPACK_IMPORTED_MODULE_1__.readTileSizeFromCSS)()
    const positions = createTilesPositions(tileSize)
    const emptyTilePosition = positions.pop()

    setBoardSize(tileSize)
    setBoardColor()
    boldActiveLevelButton()
    createTiles(positions)
    createEmptyTile(emptyTilePosition)
}

function setBoardSize(tileSize) {
    container.setAttribute('style',
        `width: ${_game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.boardSize.x * tileSize}px;
        height: ${_game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.boardSize.y * tileSize}px;`)
}

function setBoardColor() {
    const level = _game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.id
    container.classList.add(`js-${level}-border-color`)
}

function boldActiveLevelButton() {
    const buttons = document.querySelectorAll(".menu-level-button")
    buttons.forEach(button => {
        if (button.id === _game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.id) {
            button.classList.add("current-level")
        } else {
            button.classList.remove("current-level")
        }
    })
}

function createTilesPositions(tileSize) {
    const array = [];
    for (let y = 0; y < _game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.boardSize.y; y++) {
        for (let x = 0; x < _game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.currentLevel.boardSize.x; x++) {
            array.push(new _utils_position_js__WEBPACK_IMPORTED_MODULE_3__.Position(x * tileSize, y * tileSize))
        }
    }
    return array
}

function createTiles(positions) {
    const numTiles = positions.length
    let number = 1
    while (number <= numTiles) {
        const position = (0,_utils_arrayUtils_js__WEBPACK_IMPORTED_MODULE_2__.popRandom)(positions)
        createTile(position, String(number), String(number))
        number++
    }
}

function createTile(position, id, text = "") {
    let tile = document.createElement('div')
    tile.id = id
    tile.textContent = text
    tile.className = 'game-tile'
    tile.style.left = `${position.x}px`
    tile.style.top = `${position.y}px`
    container.appendChild(tile)
}

function createEmptyTile(position) {
    createTile(position, "empty")
}


/***/ }),
/* 4 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   readTileSizeFromCSS: () => (/* binding */ readTileSizeFromCSS)
/* harmony export */ });
function readTileSizeFromCSS() {
    const el = document.createElement("div")
    el.className = "game-tile"
    el.style.position = 'absolute'
    el.style.visibility = 'hidden'
    document.body.appendChild(el)

    const tileSize = window.getComputedStyle(el).width;
    document.body.removeChild(el)

    return parseInt(tileSize)
}

/***/ }),
/* 5 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   popRandom: () => (/* binding */ popRandom)
/* harmony export */ });
function popRandom(array) {
    const index = Math.random() * array.length | 0
    const [randomElement] = array.splice(index, 1)
    return randomElement
}

/***/ }),
/* 6 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Position: () => (/* binding */ Position)
/* harmony export */ });
class Position {
    #x
    #y

    constructor(x, y) {
        this.#x = parseInt(x)
        this.#y = parseInt(y)
    }

    static fromElementStyle(element) {
        return new Position(parseInt(element.style?.left ?? element.style?.right ?? 0),
            parseInt(element.style?.top ?? element.style?.bottom ?? 0))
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

    asHTMLArray() {
        return [`${this.#x}px`, `${this.#y}px`]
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

    multiply(value) {
        return new Position(this.#x * value, this.#y * value)
    }

    divide(value) {
        return new Position(this.#x / value, this.#y / value)
    }

    #validateClass(other) {
        if (!(other instanceof Position)) {
            throw new Error("This is not instance of Position")
        }
    }
}

/***/ }),
/* 7 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addGameEvents: () => (/* binding */ addGameEvents)
/* harmony export */ });
/* harmony import */ var _buttonEvents_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8);
/* harmony import */ var _tileEvents_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(10);




function addGameEvents() {
    (0,_tileEvents_js__WEBPACK_IMPORTED_MODULE_1__.addTilesEvents)()
    ;(0,_buttonEvents_js__WEBPACK_IMPORTED_MODULE_0__.addLevelButtonsEvents)()
    ;(0,_buttonEvents_js__WEBPACK_IMPORTED_MODULE_0__.addResetButtonEvent)()
}


/***/ }),
/* 8 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addLevelButtonsEvents: () => (/* binding */ addLevelButtonsEvents),
/* harmony export */   addResetButtonEvent: () => (/* binding */ addResetButtonEvent)
/* harmony export */ });
/* harmony import */ var _board_restartBoard_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9);
/* harmony import */ var _game_startGame_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1);




function addResetButtonEvent() {
    const reset = document.getElementById('reset')
    reset.addEventListener('click', () => {
        ;(0,_board_restartBoard_js__WEBPACK_IMPORTED_MODULE_0__.restartBoard)()
    })
}

function addLevelButtonsEvents() {
    const levels = document.querySelector('.menu-level')
    levels.addEventListener('click', (event) => {
        const button = event.target
        const level = button.id
        if (!button.classList.contains("current-level") && button.classList.contains("menu-level-button")) {
            _game_startGame_js__WEBPACK_IMPORTED_MODULE_1__.currentLevel.set(level)
            ;(0,_board_restartBoard_js__WEBPACK_IMPORTED_MODULE_0__.restartBoard)();
        }
    })
}

/***/ }),
/* 9 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   restartBoard: () => (/* binding */ restartBoard)
/* harmony export */ });
/* harmony import */ var _createBoard_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3);


let container

function restartBoard() {
    container = document.querySelector('.game-container')
    removeTiles()
    removeButtonColors()
    ;(0,_createBoard_js__WEBPACK_IMPORTED_MODULE_0__.createBoard)()
}

function removeTiles() {
    container.innerHTML = ''
}

function removeButtonColors() {
    const classList = container.classList
    for (const className of classList) {
        if (className.startsWith("js") && className.endsWith("border-color")) {
            classList.remove(className)
        }
    }

}

/***/ }),
/* 10 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addTilesEvents: () => (/* binding */ addTilesEvents)
/* harmony export */ });
/* harmony import */ var _utils_cssReader_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4);
/* harmony import */ var _utils_position_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6);




let container

function addTilesEvents() {
    container = document.querySelector('.game-container')

    container.addEventListener('click', (event) => {

        const emptyTile = document.getElementById('empty')
        const emptyPos = getTilePosition(emptyTile)
        const targetTile = event.target
        const targetPos = getTilePosition(targetTile)

        if (isMoveValid(emptyPos, targetPos)) {
            swapTilesPositions(targetTile, emptyTile);
            showCongratsIfVictory();
        }
    })
}

function getTilePosition(target) {
    return _utils_position_js__WEBPACK_IMPORTED_MODULE_1__.Position.fromElementStyle(target);
}

function isMoveValid(emptyPos, targetPos) {
    const tileSize = (0,_utils_cssReader_js__WEBPACK_IMPORTED_MODULE_0__.readTileSizeFromCSS)()
    const moveVector = targetPos.subtract(emptyPos)

    return moveVector.length === tileSize
}

function swapTilesPositions(targetTile, emptyTile) {
    [targetTile.style.left, emptyTile.style.left] = [emptyTile.style.left, targetTile.style.left];
    [targetTile.style.top, emptyTile.style.top] = [emptyTile.style.top, targetTile.style.top]
}

function showCongratsIfVictory() {
    if (isVictory()) setTimeout(() => {
        const messageBox = document.getElementById('game-message-box');
        messageBox.textContent = 'Congratulations, You won!'
    }, 100);
}

function isVictory() {
    const tiles = container.children

    for (let i = 1; i < tiles.length; i++) {
        const previousPos = getTilePosition(tiles[i - 1])
        const currentPos = getTilePosition(tiles[i])
        if (currentPos.compareTo(previousPos) !== 1) {
            return false
        }
    }
    console.log('You won!')
    return true;
}

/***/ }),
/* 11 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const config = {
    LEVELS: {
        easy: {
            id: "easy", boardSize: {x: 4, y: 4},
        },
        medium: {
            id: "medium", boardSize: {x: 5, y: 5},
        },
        hard: {
            id: "hard", boardSize: {x: 6, y: 4},
        },
    },

    DEFAULT_LEVEL: "hard"
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (config);


/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modules_game_startGame_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);
/* harmony import */ var _fifteen_config_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(11);




(0,_modules_game_startGame_js__WEBPACK_IMPORTED_MODULE_0__.startGame)(_fifteen_config_js__WEBPACK_IMPORTED_MODULE_1__["default"])
})();

/******/ })()
;