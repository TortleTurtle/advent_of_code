import * as fs from "node:fs/promises";

const inputFile = await fs.readFile('./day-3_input.txt');
const treeMatrix = inputFile.toString().split('\n').map((row) => {
    return row.split('');
});

function isSquare(topY, topLeftX, topRightX, treeMatrix) {
    
    const deltaX = topRightX - topLeftX;
    const bottomY = topY + deltaX;

    return (
        bottomY < treeMatrix.length   &&
        treeMatrix[bottomY][topLeftX] === "#" &&
        treeMatrix[bottomY][topRightX] === "#"
    )
}

let squareCount = 0;

for (let topY = 0; topY < (treeMatrix.length - 1); topY++) {
    // console.log("\n\ntopY: "+ topY);

    const xBoundary = treeMatrix[topY].length
    // console.log("xboundary: "+ xBoundary);

    for (let topLeftX = 0; topLeftX < (xBoundary - 1); topLeftX++) {
        // console.log("\ntopLeftX " + topLeftX);
        
        if (treeMatrix[topY][topLeftX] !== "#") continue;
        
        for (let topRightX = topLeftX + 1; topRightX < xBoundary; topRightX++) {
            // console.log("topRightX " + topRightX);

            if (treeMatrix[topY][topRightX] !== "#") continue;

            // console.log(isSquare(topY, topLeftX, topRightX, treeMatrix));
            
            if (isSquare(topY, topLeftX, topRightX, treeMatrix)) squareCount++;
        }
    }
}

console.log(squareCount);