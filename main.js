//number of tiles in one row
TILE_NUMBER = 4


function modifyGrid() {
    let container = document.getElementById('main');
    container.setAttribute('style', `grid-template-columns: repeat(${TILE_NUMBER},1fr);`);
}


function palceTiles() {
    const container = document.getElementById('main');

    for (i=1;i<TILE_NUMBER**2;i++) {
        let tile = document.createElement('div');
        tile.id = i;
        tile.textContent = i;
        tile.className = 'tile';
        container.appendChild(tile);
    }
}


function shuffle() {
    let tiles = document.getElementsByClassName('tile');
    console.log(tiles);
    const container = document.getElementById('main');
    for (i=tiles.length;i>=0;i--) {
        container.appendChild(tiles[Math.random() * i | 0]);
    }
}


function addEmptyTile() {
    const container = document.getElementById('main');
    let tile = document.createElement('div');
    tile.id = 'empty';
    container.appendChild(tile);
}


function setUp() {
    modifyGrid()
    palceTiles()
    shuffle()
    addEmptyTile()
}

setUp()