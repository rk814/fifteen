const mockInstance = ({set: jest.fn()})

jest.mock("../../src/modules/utils/currentLevel.js", () => ({
    CurrentLevel: jest.fn(() => mockInstance)
}))
jest.mock("../../src/modules/board/createBoard.js", () => ({
    createBoard: jest.fn()
}))
jest.mock("../../src/modules/events/gameEvents.js", () => ({
    addGameEvents: jest.fn()
}))


describe("startGame", () => {
    test("start game", async () => {
        const {createBoard} = await import( "../../src/modules/board/createBoard.js")
        const {addGameEvents} = await import( "../../src/modules/events/gameEvents.js")
        const {startGame} = await import( "../../src/modules/game/startGame.js")
        const {CurrentLevel} = await import( "../../src/modules/utils/currentLevel.js")

        const config = {
            LEVELS: {},
            DEFAULT_LEVEL: {}
        }
        startGame(config)

        expect(CurrentLevel).toHaveBeenCalledWith(config.LEVELS)
        expect(mockInstance.set).toHaveBeenCalledWith(config.DEFAULT_LEVEL)

        window.dispatchEvent(new Event('load'));
        expect(createBoard).toHaveBeenCalledTimes(1)
        expect(addGameEvents).toHaveBeenCalledTimes(1)
    })
})