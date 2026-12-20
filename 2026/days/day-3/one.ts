
import { splitData } from "./splitter.ts";
import type { PLACE, POINT } from "./types.ts";

export const one = (data: string): number => {
    const forest = splitData(data)
    let sum = 0;
    for (let i = 0; i < forest.length; i++) {
        for (let j = 0; j < forest[0].length; j++) {
            if (forest[i][j] === 'TREE') {
                sum += checkTree({ x: j, y: i }, forest)
            }
        }
    }
    return sum;
}

const checkTree = (treeIndex: POINT, forest: Array<Array<PLACE>>): number => {
    let x = treeIndex.x + 1;
    let y = treeIndex.y + 1;
    let sum = 0;
    for (; x < forest[0].length && y < forest.length;) {
        let p1: POINT = { x, y: treeIndex.y };
        let p2: POINT = { x: treeIndex.x, y };
        if (forest[p1.y][p1.x] === 'TREE' && forest[p2.y][p2.x] === 'TREE' && forest[p2.y][p1.x] === 'TREE') {
            sum++;
        }
        x++;
        y++;
    }
    return sum;
}

