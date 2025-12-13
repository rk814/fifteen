import {describe, jest, test, beforeEach, afterEach, expect} from "@jest/globals";
import {Position} from "../js/utils/position.js";

jest.mock("../js/game/startGame.js", () => ({currentLevel: jest.fn()}))

jest.mock("../js/utils/cssReader.js", () => ({readTileSizeFromCSS: jest.fn()}))

jest.mock("../js/utils/arrayUtils.js", () => ({
    popRandom: (array) => {
        const pseudoRandomIndex = [0, 1, 1, 0, 4, 3, 6, 2, 6, 9, 0, 10, 8, 12, 4, 7]
        const size = array.length
        const [element] = array.splice(pseudoRandomIndex[size - 1], 1)
        return element
    }
}))

import {currentLevel} from "../js/game/startGame.js";

import {readTileSizeFromCSS} from "../js/utils/cssReader.js";


describe("setup board", () => {
    describe("create board", () => {
        let container

        beforeEach(() => {
            document.body.innerHTML = "<div class='game-container'></div>" +
                "<div class='menu-level-button' id='easy'></div>" +
                "<div class='menu-level-button' id='medium'></div>"
            container = document.querySelector(".game-container")

            readTileSizeFromCSS.mockReturnValue(50)

            currentLevel.id = "easy"
            currentLevel.boardSize = {x: 4, y: 4}

        })


        afterEach(() => {
            jest.clearAllMocks()
        })


        test("board should have a proper size", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            expect(container.style.width).toBe("200px")
            expect(container.style.height).toBe("200px")
        })

        test("board should have a proper color", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            expect(container.className).toMatch(/\b.*js-.*-border-color\b/)
        })

        test("active level button should be bold", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const button = document.querySelector("#easy")
            expect(button.classList).toContain("current-level")
        })

        test("board should have 15 tiles when board size is 4", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const allTiles = Array.from(container.children).filter(child => child.classList.contains("game-tile"))
            const numberedTiles = allTiles.filter(tile => tile.textContent.match(/\d{1,2}/))
            expect(numberedTiles.length).toBe(15)
        })

        test("board should have 8 tiles when board size is 3", async () => {
            const {currentLevel} = await import("../js/game/startGame.js")
            currentLevel.boardSize.x = 3
            currentLevel.boardSize.y = 3
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const allTiles = Array.from(container.children).filter(child => child.classList.contains("game-tile"))
            const numberedTiles = allTiles.filter(tile => tile.textContent.match(/\d{1,2}/))
            expect(numberedTiles.length).toBe(8)
        })

        test("board should have 1 empty tile", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const emptyTile = Array.from(container.children).filter(child => child.id === "empty")
            expect(emptyTile.length).toBe(1)
        })

        test("all tiles should have unique positions", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js") // todo move to top
            createBoard()

            const tiles = container.children

            for (let i = 0; i < tiles.length; i++) {
                let currentTile = tiles[i];
                const currentTilePos = new Position(parseInt(currentTile.style.left), parseInt(currentTile.style.top)) // todo move to pos as constructor
                for (let j = i + 1; j < tiles.length; j++) {
                    const nextTile = tiles[j]
                    const nextTilePos = new Position(parseInt(nextTile.style.left), parseInt(nextTile.style.top))
                    expect(currentTilePos.compareTo(nextTilePos)).not.toEqual(0)
                }
            }
        })

        test("tiles should have shuffled positions", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const tiles = container.children

            const result = []
            for (let i = 1; i < tiles.length; i++) {
                const previousTile = tiles[i - 1];
                const previousTilePos = new Position(parseInt(previousTile.style.left), parseInt(previousTile.style.top))
                const currentTile = tiles[i]
                const currentTilesPos = new Position(parseInt(currentTile.style.left), parseInt(currentTile.style.top))
                result.push(currentTilesPos.compareTo(previousTilePos))
            }
            expect(result.every(n => n === 1)).toBeFalsy()
            expect(result.every(n => n === -1)).toBeFalsy()
        })

        test("any two tiles should not have the same position", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const tiles = container.children

            const result = []
            for (let i = 1; i < tiles.length; i++) {
                const previousTile = tiles[i - 1];
                const previousTilePos = new Position(parseInt(previousTile.style.left), parseInt(previousTile.style.top))
                const currentTile = tiles[i]
                const currentTilesPos = new Position(parseInt(currentTile.style.left), parseInt(currentTile.style.top))
                result.push(currentTilesPos.compareTo(previousTilePos))
            }
            expect(result.some(n => n === 0)).toBeFalsy()
        })

        test("empty tile should be on last position", async () => {
            const {createBoard} = await import("../js/board/boardSetup.js")
            createBoard()

            const emptyTile = document.querySelector("#empty")
            const left = emptyTile.style.left
            expect(left).toMatch(/\d+px/)
            expect(parseInt(left, 10)).toBe(150)

            const top = emptyTile.style.top
            expect(top).toMatch(/\d+px/)
            expect(parseInt(top, 10)).toBe(150)
        })
        test("all positions should be within border size", async () => {
                const {createBoard} = await import("../js/board/boardSetup.js")
                createBoard()

                const allTiles = container.children
                for (const tile of allTiles) {
                    const left = tile.style.left
                    expect(left).toMatch(/\d+px/)
                    expect(parseInt(left, 10)).toBeLessThanOrEqual(150)

                    const top = tile.style.top
                    expect(top).toMatch(/\d+px/)
                    expect(parseInt(top, 10)).toBeLessThanOrEqual(150)
                }
            }
        )


    })
})