import { generateCombinations } from "./helpers.ts";
import { splitData, splitData2 } from "./splitter.ts"
import type { SIGN } from "./types.ts";


export const two = (data: string): number => {
    const barcodes = splitData2(data);
    return generateCombinations(barcodes);
}
