
export const generateCombinations = (word: string): number => {
    let signsMap = getSignsMap(word);

    for (let i = 1; i < word.length; i++) {
        let tempMap = Array.from(signsMap);
        if (checkInstructionSize(tempMap, word, i)) {
            //console.log(word, i)
            return i
        }
    }
    return 0;
}

export const checkInstructionSize = (signsMap: [string, number[]][], word: string, step: number) => {
    for (let j = 0; j < signsMap.length; j++) {
        let currentIndexes = [...signsMap[j][1]].sort((a, b) => a - b);
        let currentLetter = signsMap[j][0];
        for (let k = currentIndexes[0] % step; k <= word.length; k += step) {
            if (word[k] === '?') {
                let before = word.slice(0, k);
                // console.log(step, 'before', before)
                let after = word.slice(k + 1, word.length);
                word = before + currentLetter + after;
                //  console.log(step, 'After', after)
                continue;
            }
            if (word[k] !== currentLetter) {
                return false
            }
        }
    }
    return true
}


export const getSignsMap = (word: string): Map<string, Array<number>> => {
    const signsMap = new Map<string, Array<number>>();
    for (let i = 0; i < word.length; i++) {
        if (word[i] !== '?') {
            signsMap.set(word[i], [...signsMap.get(word[i]) || [], i]);
        }
    }
    return signsMap;
}