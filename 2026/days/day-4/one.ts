
import { generateCombinations } from "./helpers.ts";
import { splitData } from "./splitter.ts";

export const one = (data: string): number => {
    const barcodes = splitData(data)
    let sumOfInstructions = 0;
    for (let i = 0; i < barcodes.length; i++) {
        sumOfInstructions += generateCombinations(barcodes[i]);
    }
    return sumOfInstructions
}
