import { calculateDistances } from "./helpers.ts";
import { splitData } from "./splitter.ts";

export const one = (data: string): number => {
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
    for (let i = 0; i < colors.length; i++) {
        let end = colors[i];
        let distance = distances[start][end];
        start = end;
        sum += distance;
    }
    return sum;
}

