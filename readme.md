# 15
![overview](img/overview.png)
## Overview
**15** is a classic sliding puzzle game, most likely created in the 19th century. 
It consists of 15 numbered tiles placed in a 4×4 grid, with one tile missing. The empty space allows adjacent tiles to slide into it.
The goal of the game is to arrange all tiles in ascending order from 1 to 15.

This implementation extends the classic game by introducing **multiple levels** with different board sizes, including **rectangular (non-square)** boards.

### Solvability
From a mathematical perspective, generating only solvable puzzles is surprisingly complex.
For any rectangular grid larger than 2×2, only half of all possible tile combinations are solvable. What I implemented here is a simple, repetitive algorithm based on random sequences.  
The history and theory behind the puzzle can be found here: [15 puzzle - Wikipedia](https://en.wikipedia.org/wiki/15_puzzle)

## Features
### Configuration
The game uses a configuration file that allows you to customize several elements:
- **board size** per level - Sets board size of both board dimensions.
- **default level** - Defines which level is loaded initially when the game starts.   

Example of configuration file for 2 levels with easy as default level:

```js
// fifteen.config.src

const config = {
    LEVELS: {
        easy: {
            id: "easy",
            boardSize: {width: 3, height: 4}
        },
        hard: {
            id: "hard",
            boardSize: {width: 4, width: 4}
        },
    },
    DEFAULT_LEVEL: "easy"
}
```

### Webpack
The project is bundled using **Webpack**.

## Test coverage
Tests are written using **Jest**.
ES module imports are handled by **Babel**.

Test coverage exceeds 100% of the codebase.

Running tests:  

```npm test```

To view test coverage open the following file in your browser:

```./coverage/lcov-report/index.html```

## Run
To play the game, open the compiled version of the application in web browser:

```./dist/index.html```
