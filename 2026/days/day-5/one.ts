
import { evaluate } from "./helpers.ts";
import { splitData } from "./splitter.ts";

export const one = (data: string): number => {
    const instructions = splitData(data)
    let current = 0;
    let numbersObteinable = new Set<number>();
    for (let i = 0; i < instructions.length; i++) {
        let current2 = evaluate(current, instructions[i]);
        for (let j = 0; j < instructions.length; j++) {
            let current3 = evaluate(current2, instructions[j]);
            for (let k = 0; k < instructions.length; k++) {
                numbersObteinable.add(evaluate(current3, instructions[k]));
            }
        }
    }
    let sum = 0;
    for (let num of numbersObteinable) {
        if (!Number.isNaN(num)) {
            sum += num;
        }
    }
    return sum
}
