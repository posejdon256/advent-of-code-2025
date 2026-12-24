import type { INSTRUCTION, OCT } from './types.ts'


export const splitData = (data: string): Array<INSTRUCTION> => {
    const arr = data.split(' ').map(instruction => {
        const value = instruction.substring(1, instruction.length - 1);
        if (value === 'oct') {
            return { name: 'oct' } as INSTRUCTION;
        }
        if (value === 'bksp') {
            return { name: 'bspc' } as INSTRUCTION
        }
        if (value[0] === '*') {
            return { name: 'multiply', first: parseInt(value.substring(1, value.length), 10) } as INSTRUCTION
        }
        if (value[0] === '/') {
            return { name: 'divide', first: parseInt(value.substring(1, value.length), 10) } as INSTRUCTION
        }
        const changeNumbers = value.split('->');
        if (changeNumbers.length === 1) {
            return { name: 'number', first: parseInt(value, 10) } as INSTRUCTION
        }
        return { name: 'change', first: parseInt(changeNumbers[0], 10), second: parseInt(changeNumbers[1], 10) } as INSTRUCTION
    });
    return arr;
}

export const splitData2 = (data: string): string => {
    const arr = data.split('\n').join('');
    return arr;
}