import { calculateDistances } from "./helpers.ts";
import { splitData } from "./splitter.ts";
import type { MAX } from "./types.ts";

export const two = (data: string): number => {
    const positions = new Map([
        ["r", 0],
        ["o", 1],
        ["y", 2],
        ["g", 3],
        ["b", 4],
        ["v", 5]
    ]);
    const colors = splitData(data, positions);
    const distances = calculateDistances(positions);
    let start = 0;
    let sum = 0;
    console.log(colors)
    while (colors.length > 0) {
        const max = findFarestPosition(start, colors, distances);
        console.log(distances[start][max.color])
        sum += distances[start][max.color];
        start = max.color;
        colors.splice(max.ind, 1);

    }
    return sum;
}

const findFarestPosition = (start: number, colors: Array<number>, distances: Array<Array<number>>): MAX => {
    let max: MAX = { dist: 0, ind: -1, color: -1 };
    for (let i = 0; i < colors.length; i++) {
        let distance = distances[start][colors[i]]
        if (distance > max.dist) {
            max.dist = distance;
            max.color = colors[i];
            max.ind = i;
        }
        if (max.dist === 6) {
            return max;
        }
    }
    return max;
}
