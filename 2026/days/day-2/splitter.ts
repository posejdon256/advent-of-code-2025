export const splitData = (data: string, positions: Map<string, number>): Array<number> => {
    const arr = data.split('').map((key: string) => positions.get(key)).filter((x) => x !== undefined);
    console.log(arr)
    return arr;
}