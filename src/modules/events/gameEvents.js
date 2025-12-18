import {addLevelButtonsEvents, addResetButtonEvent} from "./buttonEvents.js";
import {addTilesEvents} from "./tileEvents.js";


export function addGameEvents() {
    addTilesEvents()
    addLevelButtonsEvents()
    addResetButtonEvent()
}
