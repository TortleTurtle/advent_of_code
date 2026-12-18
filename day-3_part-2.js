import * as fs from "node:fs/promises";

const inputFile = await fs.readFile('./day-3_input.txt');
const treeMatrix = inputFile.toString().split('\n').map((row) => {
    return row.split('');
});
const treeMatrixWidth = treeMatrix[0].length

function checkForSquares(topY, topX) {
    
    const isTree = (x, y) => {
        return (
            x > -1 && x < treeMatrixWidth &&
            y > -1 && y < treeMatrix.length &&
            treeMatrix[y][x] === "#"
        )
    }

    let squareCount = 0;
    for (let squareWidth = treeMatrixWidth; squareWidth > 0; squareWidth--) {
        for (let offset = 0; offset < squareWidth; offset++) {
            const firstLeg = squareWidth - offset;
            
            const rightCorner = {
                x: topX + firstLeg, // naar rechts
                y: topY + offset,   // naar onder
            }
            const bottomCorner = {
                x: rightCorner.x - offset,     // naar links
                y: rightCorner.y + firstLeg,   // naar onder
            }
            const leftCorner = {
                x: bottomCorner.x - firstLeg, // naar links
                y: bottomCorner.y - offset,   // naar boven
            }

            if (
                isTree(rightCorner.x, rightCorner.y) &&
                isTree(bottomCorner.x, bottomCorner.y) &&
                isTree(leftCorner.x, leftCorner.y)
            ) squareCount++
        }
    }

    return squareCount
}

let totalSquareCount = 0;

for (let topY = 0; topY < (treeMatrix.length - 1); topY++) {

    for (let topX = 0; topX < (treeMatrixWidth - 1); topX++) {
        
        if (treeMatrix[topY][topX] !== "#") continue;
        
        totalSquareCount += checkForSquares(topY, topX);
    }
}

console.log(totalSquareCount);