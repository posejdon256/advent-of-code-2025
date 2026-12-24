
import { evaluate } from "./helpers.ts";
import { splitData } from "./splitter.ts";
import type { INSTRUCTION } from "./types.ts";

export const two = (data: string): number => {
    const instructions = splitData(data)
    let current = 0;
    let numbersObteinable = new Set<number>();
    let startableInstructions = instructions.filter(x => x.name == 'number');
    // console.log(ins)
    for (let i = 0; i < instructions.length; i++) {
        let current2 = evaluate(current, instructions[i]);
        if (current2 <= 9999) {
            recursion(1, numbersObteinable, instructions, current2);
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

const recursion = (depth: number, visited: Set<number>, instructions: INSTRUCTION[], current: number): void => {
    if (depth === 1000000) {
        return
    }
    if (visited.has(current)) {
        return;
    }
    visited.add(current)
    for (let i = 0; i < instructions.length; i++) {
        let evaluated = evaluate(current, instructions[i]);
        if (evaluated <= 9999) {
            recursion(depth + 1, visited, instructions, evaluated);
        }
    }
}
