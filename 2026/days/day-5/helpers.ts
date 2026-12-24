import type { INSTRUCTION } from './types.ts';

export const evaluate = (start: number, clicked: INSTRUCTION): number => {
    switch (clicked.name) {
        case 'number':
            return evaluateNumber(start, clicked);
        case 'multiply':
            return evaluatMultiply(start, clicked);
        case 'divide':
            return evaluateDivide(start, clicked);
        case 'change':
            return evaluateChange(start, clicked);
        case 'oct':
            return evaluateOct(start, clicked);
        case 'bspc':
        default:
            return evaluateBkspc(start, clicked);
    }
}

export const evaluateNumber = (start: number, clicked: INSTRUCTION): number => {
    return start * 10 + clicked.first!;
}

export const evaluatMultiply = (start: number, clicked: INSTRUCTION): number => {
    return start * clicked.first!;
}

export const evaluateDivide = (start: number, clicked: INSTRUCTION): number => {
    return Math.floor(start / clicked.first!);
}

export const evaluateChange = (start: number, clicked: INSTRUCTION): number => {
    const currentStartAsString = start.toString().replaceAll(clicked.first!.toString(), clicked.second!.toString());
    return parseInt(currentStartAsString, 10);
}

export const evaluateOct = (start: number, clicked: INSTRUCTION): number => {
    let tempStart = start;
    let result = '';
    let started = false;
    if (start === 0) {
        return 0
    }
    for (let i = 10; i >= 0; i--) {
        let current = 8 ** i;
        if (current <= tempStart) {
            started = true;
            const inside = Math.floor(tempStart / current);
            result += inside;
            tempStart -= inside * current;
        } else if (started) {
            result += '0';
        }
    }
    return parseInt(result, 10);
}

export const evaluateBkspc = (start: number, clicked: INSTRUCTION): number => {
    return Math.floor(start / 10);
}