import type { PLACE } from "./types.ts";

export const splitData = (data: string): Array<Array<PLACE>> => {
    const arr = data.split('\n')
        .map((row: string) => {
            return row.split('')
                .map(place => place === '.' ? 'GROUND' : 'TREE' as PLACE)
                .filter(x => x !== undefined)
        })
    return arr;
}