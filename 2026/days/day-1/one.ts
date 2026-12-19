import { splitData } from "./splitter.ts";

export const one = (data: string): number => {
    const ids = splitData(data);
    const groups = ids.reduce((prev, current) => {
        if (!prev[current]) {
            prev[current] = 0
        }
        prev[current]++;
        return prev
    }, {} as Record<number, number>)
    const results = new Array<[string, number]>()
    for (const key in groups) {
        const num_key = parseInt(key, 10)
        const number_of_elements = groups[key];
        if (results.length == 0) {
            results.push([key, number_of_elements]);
            continue
        }
        for (let i = 0; i < results.length; i++) {
            if (results[i][1] > number_of_elements) {
                results.splice(i, 0, [key, number_of_elements])
                break
            }
            if (i == results.length - 1) {
                results.push([key, number_of_elements])
                break
            }
        }

    }
    console.log(results)
    return parseInt(results[results.length - 1][0], 10) * parseInt(results[results.length - 2][0], 10) * parseInt(results[results.length - 3][0], 10)
}
