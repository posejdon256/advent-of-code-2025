import { splitData } from "./splitter.ts"
import type { PLACE, POINT } from "./types.ts";


export const two = (data: string): number => {
    const forest = splitData(data);
    const { positionsArray, positionsSet: positions } = fillPostions(forest)
    let sum = 0;
    for (let i = 0; i < positionsArray.length; i++) {
        const pos1 = positionsArray[i]
        for (let j = i + 1; j < positionsArray.length; j++) {
            const pos2 = positionsArray[j];
            const v: POINT = { x: pos2.x - pos1.x, y: pos2.y - pos1.y };
            const pos3: POINT = { x: pos1.x - v.y, y: pos1.y + v.x };
            const pos4: POINT = { x: pos2.x - v.y, y: pos2.y + v.x };
            if (pos3.x < 0 || pos4.x < 0 || pos3.y < 0 || pos4.y < 0 && pos3.x >= forest.length || pos3.y >= forest.length || pos4.x >= forest.length || pos4.y >= forest.length) {
                continue;
            }
            if (positions.has(`${pos3.x}_${pos3.y}`) && positions.has(`${pos4.x}_${pos4.y}`)) {
                sum++;
            }
        }
    }
    return sum / 2
}

const fillPostions = (forest: Array<Array<PLACE>>): { positionsSet: Set<string>, positionsArray: Array<POINT> } => {
    const positionsSet: Set<string> = new Set();
    const positionsArray: Array<POINT> = new Array();
    for (let i = 0; i < forest.length; i++) {
        for (let j = 0; j < forest[0].length; j++) {
            if (forest[i][j] === 'TREE') {
                positionsSet.add(`${j}_${i}`);
                positionsArray.push({ x: j, y: i });
            }
        }
    }
    return { positionsArray, positionsSet }
}
