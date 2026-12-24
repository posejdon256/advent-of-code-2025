export type NUMBER = number;
export type MULTIPLY = number;
export type CHANGE = {
    first: number,
    second: number
}
export type DIVIDE = number;
export type OCT = 'oct';
export type BSPC = 'bkspc';

export type INSTRUCTION = {
    name: 'multiply' | 'number' | 'divide' | 'change' | 'oct' | 'bspc',
    first?: number,
    second?: number
}