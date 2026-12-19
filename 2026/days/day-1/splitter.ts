export const splitData = (data: string): Array<number> => {
    const arr = data.split('\n').map(x => parseInt(x, 10));
    console.log(arr)
    return arr;
}