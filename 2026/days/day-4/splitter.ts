import type { SIGN } from './types.ts'


export const splitData = (data: string): Array<string> => {
    const arr = data.split('\n').map(word => word);
    return arr;
}

export const splitData2 = (data: string): string => {
    const arr = data.split('\n').join('');
    return arr;
}