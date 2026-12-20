import * as fs from "node:fs/promises";

/* split string in segments of 1,2,3,etc ex:
 * o??v???y
 * o? ?v ?? ?y
 * If endpiece does not match segment size, fill with ? this normalize positions as cutoffs are allowed.
 * o?? v?? ?y   -> o?? v?? ?y?
 */
function breakIntoParts(barcode, partSize) {
    let barcodeParts = [];
    
    const amountOfParts = Math.ceil(barcode.length / partSize)
    for (let partIndex = 0; partIndex < amountOfParts; partIndex++) {
        const start = partSize * partIndex;
        const end = start + partSize;

        const part = barcode.slice(
                start,
                end
        )

        barcodeParts.push(part);
    }
    
    // check length of last part.
    const deltaSize = partSize - barcodeParts[amountOfParts - 1].length
    if (deltaSize > 0) {
        barcodeParts[amountOfParts - 1] = barcodeParts[amountOfParts - 1] + '?'.repeat(deltaSize);
    }
    
    return barcodeParts
}

/* Comparing parts
 * take first part as base for pattern
 * compare each part with pattern
 * Overwrite ? in pattern with characters from parts.
 */
function hasValidPattern(barcodeParts){
    
    const pattern = barcodeParts[0].split('');

    for (const part of barcodeParts) {

        const partArray = part.split('');

        for (let i = 0; i < pattern.length; i++) {
            const patternChar = pattern[i];
            const partChar = partArray[i];

            if (patternChar === partChar || partChar === '?') continue;
            
            if (patternChar === '?') {
                pattern[i] = partChar;
                continue;
            }
            
            // patern fails both hare not '?'
            return false;
        }

    }

    return true;
}

function findShortestPattern(barcode){

    for (let partSize = 1; partSize < barcode.length; partSize++) {
        const barcodeParts = breakIntoParts(barcode, partSize);

        if ( !hasValidPattern(barcodeParts) ) continue

        return partSize// this is amount of instructions.
    }

    // unable to break into smaller parts
    return barcode.length
}

const file = await fs.open('./day-4_input.txt');

let totalInstructions = 0;
for await (const barcode of file.readLines()) {
    
    totalInstructions += findShortestPattern(barcode);
    
}

console.log('day 1', totalInstructions);

const input = await fs.readFile('./day-4_input.txt');
const barcode = input.toString().replaceAll('\n', '');

console.log('day 2', findShortestPattern(barcode));