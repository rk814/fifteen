import {describe, jest, test, beforeEach, afterEach, expect} from "@jest/globals"
import {Position} from "../../src/modules/utils/position.js"

jest.mock("../../src/modules/game/startGame.js", () => ({currentLevel: jest.fn()}))

jest.mock("../../src/modules/utils/cssReader.js", () => ({readTileSizeFromCSS: jest.fn()}))

jest.mock("../../src/modules/board/Board.js", () => ({
    Board: jest.fn().mockImplementation((width, height) => {
        const {Position} = jest.requireActual("../../src/modules/utils/position.js");
        return {
            board: Array(width * height).fill(0),
            getPosition: jest.fn().mockImplementation((index) => new Position(index % width, index / width))
        }
    })
}))


import {currentLevel} from "../../src/modules/game/startGame.js"

import {readTileSizeFromCSS} from "../../src/modules/utils/cssReader.js"

import {createBoard} from "../../src/modules/board/createBoard.js"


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
            currentLevel.boardSize = {width: 4, height: 4}
        })


        afterEach(() => {
            jest.clearAllMocks()
        })


        test("board should have a proper size", () => {
            createBoard()

            expect(container.style.width).toBe("200px")
            expect(container.style.height).toBe("200px")
        })

        test("board should have a proper color", () => {
            createBoard()

            expect(container.className).toMatch(/\b.*js-.*-border-color\b/)
        })

        test("active level button should be bold", () => {
            createBoard()

            const button = document.querySelector("#easy")
            expect(button.classList).toContain("current-level")
        })

        test("board should have 15 tiles when board size is 4", () => {
            createBoard()

            const allTiles = Array.from(container.children).filter(child => child.classList.contains("game-tile"))

            const numberedTiles = allTiles.filter(tile => tile.textContent.match(/\d{1,2}/))
            expect(numberedTiles.length).toBe(15)
        })

        test("board should have 8 tiles when board size is 3", () => {
            currentLevel.boardSize.width = 3
            currentLevel.boardSize.height = 3

            createBoard()

            const allTiles = Array.from(container.children).filter(child => child.classList.contains("game-tile"))
            const numberedTiles = allTiles.filter(tile => tile.textContent.match(/\d{1,2}/))
            expect(numberedTiles.length).toBe(8)
        })

        test("board should have 1 empty tile", () => {
            createBoard()

            const emptyTile = Array.from(container.children).filter(child => child.id === "empty")
            expect(emptyTile.length).toBe(1)
        })

        test("all tiles should have unique positions", () => {
            createBoard()

            const tiles = container.children

            for (let i = 0; i < tiles.length; i++) {
                let currentTile = tiles[i];
                const currentTilePos = Position.fromElementStyle(currentTile)
                for (let j = i + 1; j < tiles.length; j++) {
                    const nextTile = tiles[j]
                    const nextTilePos = Position.fromElementStyle(nextTile)
                    expect(currentTilePos.compareTo(nextTilePos)).not.toEqual(0)
                }
            }
        })

        test("tiles should have shuffled positions", () => {
            createBoard()

            const tiles = container.children

            const result = []
            for (let i = 1; i < tiles.length; i++) {
                const previousTile = tiles[i - 1];
                const previousTilePos = Position.fromElementStyle(previousTile)
                const currentTile = tiles[i]
                const currentTilesPos = Position.fromElementStyle(currentTile)
                result.push(currentTilesPos.compareTo(previousTilePos))
            }
            expect(result.every(n => n === 1)).toBeFalsy()
            expect(result.every(n => n === -1)).toBeFalsy()
        })

        test("any two tiles should not have the same position", () => {
            createBoard()

            const tiles = container.children

            const result = []
            for (let i = 1; i < tiles.length; i++) {
                const previousTile = tiles[i - 1];
                const previousTilePos = Position.fromElementStyle(previousTile)
                const currentTile = tiles[i]
                const currentTilesPos = Position.fromElementStyle(currentTile)
                result.push(currentTilesPos.compareTo(previousTilePos))
            }
            expect(result.some(n => n === 0)).toBeFalsy()
        })

        test("all positions should be within border size", () => {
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
        })
    })
})