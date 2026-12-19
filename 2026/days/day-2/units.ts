import { exampleData } from "./data.ts";
import { calculateDistances } from "./helpers.ts";
import { splitData } from "./splitter.ts";

const positions = new Map([
    ["r", 0],
    ["o", 1],
    ["y", 2],
    ["g", 3],
    ["b", 4],
    ["v", 5]
]);
export const units = (...methods: Parameters<(...args: any) => any>): boolean => {
    let areOk = true;
    areOk = areOk && testSplitData(splitData);
    areOk = areOk && testBuildingMatrix(calculateDistances);
    return areOk;
}

const testSplitData = (splitData: (...args: any) => any): boolean => {
    const result: Array<number> = splitData(exampleData, positions)
    if (result[0] === 1 && result[2] === 4) {
        return true;
    }
    console.log('UNIT FAILED "', splitData.name, '"', result, 'NOT EQUAL', true);
    return false;
}

const testBuildingMatrix = (matrixBuilder: (positions: Map<string, number>) => Array<Array<number>>): boolean => {
    const result = matrixBuilder(positions);
    console.log(result)
    return result[0][0] === 6 && result[2][0] === 4 && result[5][4] === 5;
}