TILE_NUMBER = 4; //number of tiles in one row
M = 80; //modul

function createPositionList() {
    array = [];
    for (y=0; y<TILE_NUMBER;y++) {
        for (x=0; x<TILE_NUMBER;x++) {
            array.push([x*M,y*M]);
        }
    }
    return array;
}


function shuffle(array) {
    for (i=array.length;i>=0;i--) {
        let number = Math.random() * i | 0
        let element = array[number];
        array.splice(number,1)
        array.push(element);
    }
    return;
}


function modifyContainer() {
    let container = document.getElementById('main');
    container.setAttribute('style', `width: ${TILE_NUMBER*M}px; height: ${TILE_NUMBER*M}px;`);
}


function palceTiles(positions) {
    const container = document.getElementById('main');

    for (i=0;i<TILE_NUMBER**2-1;i++) {
        let tile = document.createElement('div');
        tile.id = i+1;
        tile.textContent = i+1;
        tile.className = 'tile';
        tile.style.left = positions[i][0]+'px';
        tile.style.top = positions[i][1]+'px';
        container.appendChild(tile);
    }
}


function addEmptyTile(position) {
    const container = document.getElementById('main');
    let tile = document.createElement('div');
    tile.id = 'empty';
    tile.style.left = position[0]+'px';
    tile.style.top = position[1]+'px';
    container.appendChild(tile);
}


function setUp() {
    modifyContainer()
    positionList = createPositionList();
    emptyTilePosition = positionList.pop();
    shuffle(positionList);
    palceTiles(positionList);
    addEmptyTile(emptyTilePosition);
}

setUp()