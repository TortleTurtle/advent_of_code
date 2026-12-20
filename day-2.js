import * as fs from "node:fs/promises"

function getDistance(currentWaypoint, nextWaypoint) {
    // if index start > index stop. distance = 6 - difference index.
    // else distance = difference index
    // difference index = abs(start - stop)
    const waypointPattern = ['r', 'o', 'y', 'g', 'b', 'v'];
    const startIndex = waypointPattern.indexOf(currentWaypoint);
    const stopIndex = waypointPattern.indexOf(nextWaypoint);

    if (startIndex === stopIndex) return 6;
    
    const absDifference = Math.abs(stopIndex - startIndex);

    if (startIndex < stopIndex) return absDifference;

    return 6 - absDifference;
}

const inputFile = await fs.readFile('./day-2_input.txt');
const inputString = await inputFile.toString();
const instructions = inputString.split("");

let currentWaypoint = 'r';
let totalDistance = 0;
// Order is reversed
const waypointOccurence = new Map([
    ['r', 0],
    ['v', 0],
    ['b', 0],
    ['g', 0],
    ['y', 0],
    ['o', 0],
]);

instructions.forEach((instruction) => {
    const newOccurenceAmount = waypointOccurence.get(instruction) + 1;
    waypointOccurence.set(instruction, newOccurenceAmount);
    
    totalDistance += getDistance(currentWaypoint, instruction);
    currentWaypoint = instruction;
})
console.log(totalDistance);

// Part 2
let greatestPossibleDistance = 0;
let jumpsToDifferentLetter = [];
waypointOccurence.forEach((occurance, waypoint) => {
    if (occurance === 0) return;

    if (waypoint === 'r') {
        greatestPossibleDistance += (occurance * 6);
        return;
    } else {
        greatestPossibleDistance += ((occurance - 1) * 6);
    }

    jumpsToDifferentLetter.push(waypoint);
})

currentWaypoint = 'r'
jumpsToDifferentLetter.forEach((waypoint) => {
    greatestPossibleDistance += getDistance(currentWaypoint, waypoint)
    currentWaypoint = waypoint;
})

console.log(greatestPossibleDistance);