export const calculateDistances = (positions: Map<string, number>): Array<Array<number>> => {
    const dists = new Array(6);
    for (let i = 0; i < 6; i++) {
        dists[i] = new Array(6);
        for (let j = 0; j < 6; j++) {
            const ind = (i + j + 1) % 6;
            dists[i][ind] = j + 1;
        }
    }
    return dists;
}