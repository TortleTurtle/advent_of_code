import * as fs from 'node:fs/promises';

const inputFile = await fs.open('./day-1_input.txt');
const mapIdOccurences = new Map();

for await (const id of inputFile.readLines()){
    // create hashmap / key value pairs. count occurences.
    let newValue = mapIdOccurences.get(id) ? mapIdOccurences.get(id) + 1 : 1;
    mapIdOccurences.set(id, newValue)
}

// order resulting hasmap by occurences grab first three.
const idsOrderedByOccurence = [];

mapIdOccurences.forEach((occurences, id) => {
    if (idsOrderedByOccurence.length === 0) {
        idsOrderedByOccurence.push({'id': id, 'occurences': occurences});
        return;
    }

    for (let i = 0; i < idsOrderedByOccurence.length; i++) {
        if (occurences < idsOrderedByOccurence[i].occurences) continue;

        // insert at location.
        idsOrderedByOccurence.splice(i, 0, {'id': id, 'occurences': occurences});
        return
    }

    idsOrderedByOccurence.push({'id': id, 'occurences': occurences});
})

// multiplication result
const multiplicationMostCommon = idsOrderedByOccurence[0].id * idsOrderedByOccurence[1].id * idsOrderedByOccurence[2].id

const lastIndex = idsOrderedByOccurence.length - 1;
const multiplicationLeastCommon = idsOrderedByOccurence[lastIndex].id * idsOrderedByOccurence[lastIndex - 1].id * idsOrderedByOccurence[lastIndex - 2].id;

console.log(multiplicationLeastCommon);