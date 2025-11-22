TILE_NUMBER = 4; //number of tiles in one row
M = 80; //modul

function createPositionList() {
    array = [];
    for (y = 0; y < TILE_NUMBER; y++) {
        for (x = 0; x < TILE_NUMBER; x++) {
            array.push([x * M, y * M]);
        }
    }
    return array;
}


function shuffle(array) {
    for (i = array.length; i >= 0; i--) {
        let number = Math.random() * i | 0
        let element = array[number];
        array.splice(number, 1)
        array.push(element);
    }
    return;
}


function modifyContainer() {
    const container = document.getElementById('main');
    container.setAttribute('style', `width: ${TILE_NUMBER * M}px; height: ${TILE_NUMBER * M}px;`);
}


function palceTiles(positions) {
    let container = document.getElementById('main');
    container.innerHTML = '';

    for (i = 0; i < TILE_NUMBER ** 2 - 1; i++) {
        let tile = document.createElement('div');
        tile.id = i + 1;
        tile.textContent = i + 1;
        tile.className = 'tile';
        tile.style.left = positions[i][0] + 'px';
        tile.style.top = positions[i][1] + 'px';
        container.appendChild(tile);
    }
}


function addEmptyTile(position) {
    const container = document.getElementById('main');
    let tile = document.createElement('div');
    tile.id = 'empty';
    tile.style.left = position[0] + 'px';
    tile.style.top = position[1] + 'px';
    container.appendChild(tile);
}


function checkWin() {
    const container = document.getElementById('main');
    tiles = container.children;
    for (i = 0; i < tiles.length - 1; i++) {
        if ((parseInt(tiles[i].style.left) === createPositionList()[i][0]) &&
            (parseInt(tiles[i].style.top) === createPositionList()[i][1])) {
            console.log(`${tiles[i].textContent} on rigth position`);
        } else {
            return 0;
        }

    }
    console.log('You won!')
    return 1;
}


function addTilesEvent() {
    const container = document.getElementById('main');

    container.addEventListener('click', (e) => {
        let emptyTile = document.getElementById('empty');
        let emptyLeft = parseInt(emptyTile.style.left), emptyTop = parseInt(emptyTile.style.top);

        let target = e.target;
        let targetLeft = parseInt(target.style.left), targetTop = parseInt(target.style.top);

        if ((targetLeft - emptyLeft === 0 && Math.abs(targetTop - emptyTop) === M) ||
            (Math.abs(targetLeft - emptyLeft) === M && targetTop - emptyTop === 0)) {
            [target.style.left, emptyTile.style.left] = [emptyTile.style.left, target.style.left];
            [target.style.top, emptyTile.style.top] = [emptyTile.style.top, target.style.top];

            if (checkWin()) setTimeout(() => {
                const messageBox = document.getElementById('message-box');
                messageBox.textContent = 'Congratulations, You won!'
            }, 100);
        }
    })
}


function changeColor(color) {
    const container = document.getElementById('main');
    container.style.borderColor = color;
    const tiles = container.children;
    for (const tile of tiles) tile.style.borderColor = color;
}


function addLevelEvent() {
    const levels = document.getElementById('levels');
    levels.addEventListener('click', (e) => {
        let currentLevel = TILE_NUMBER
        switch (e.target.id) {
            case 'easy': TILE_NUMBER = 3;
                break;
            case 'medium':
                TILE_NUMBER = 4;
                break;
            case 'hard':
                TILE_NUMBER = 5;
                break;
        }
        if (currentLevel !== TILE_NUMBER) {
            setUp();
            changeColor(getComputedStyle(e.target).backgroundColor);
        }
    })
}

function addResetEvent() {
    const reset = document.getElementById('reset');
    reset.addEventListener('click', () => {
        setUp();
        let color
        switch (TILE_NUMBER) {
            case 3: color = getComputedStyle(document.getElementById('easy')).backgroundColor;
                break;
            case 4: color = getComputedStyle(document.getElementById('medium')).backgroundColor;
                break;
            case 5: color = getComputedStyle(document.getElementById('hard')).backgroundColor;
                break;
        }
        changeColor(color);
    });
}


function setUp() {
    modifyContainer()
    positionList = createPositionList();
    emptyTilePosition = positionList.pop();
    shuffle(positionList);
    palceTiles(positionList);
    addEmptyTile(emptyTilePosition);
}


addEventListener('load', function () {
    setUp()
    addTilesEvent();
    addResetEvent();
    addLevelEvent();
});
