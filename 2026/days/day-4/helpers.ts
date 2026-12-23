

export const generateCombinations = (word: string): number => {
    let uniqueSigns = new Map<string, number>();
    for (let i = 0; i < word.length; i++) {
        if (word[i] !== '?') {
            uniqueSigns.set(word[i], uniqueSigns.get(word[i]) ?? 0 + 1);
        }
    }
    const signsArray = Array.from(uniqueSigns);
    //  console.log(signsArray)
    let numberOfSigns = signsArray.length;
    if (numberOfSigns === 0) {
        return 1;
    }
    for (let i = numberOfSigns; i <= word.length; i++) {
        //console.log(i)
        const combinationSize = i;
        const combination = getCombination(combinationSize, word, signsArray);
        if (combination !== undefined) {
            //  console.log(word.join(''), combination)
            return combination;
        }
    }
    // console.log('NOT FOUND', word.join(''))
    return 0;
}

export const getCombination = (combinationSize: number, word: string, uniqueSigns: Array<[string, Number]>, current?: string): number | undefined => {
    let newCurrent = current || '';
    if (newCurrent?.length === combinationSize) {
        if (isFitting(newCurrent, word)) {
            return newCurrent.length;
        }
        return undefined
    }
    if (newCurrent.length >= word.length) {
        return word.length;
    }
    if (word[newCurrent.length] !== '?') {
        newCurrent = newCurrent + word[newCurrent.length]
        let combinationResult = getCombination(combinationSize, word, uniqueSigns, newCurrent);
        return combinationResult
    }
    //console.log(newCurrent, word)
    for (let i = 0; i < uniqueSigns.length; i++) {
        const sign = uniqueSigns[i][0]
        let combinationResult = getCombination(combinationSize, word, uniqueSigns, newCurrent + sign);
        if (combinationResult) {
            return combinationResult
        }
    }
}

export const isFitting = (current: string, word: string): boolean => {
    for (let i = 0; i < current.length; i++) {
        if (isSignFits(current[i], word[0])) {
            for (let j = 0; j < word.length; j++) {
                if (!isSignFits(current[(i + j) % current.length], word[j])) {
                    break;
                }
                if (j === word.length - 1) {
                    return true
                }
            }
        }
    }
    return false;
}

export const mayFit = (current: string, word: string): boolean => {
    if (isSignFits(current[0], word[0])) {
        for (let j = 0; j < word.length; j++) {
            if (!isSignFits(current[j % current.length], word[j])) {
                if (j < current.length) {
                    return false
                }
                return true
            }
            if (j === word.length - 1) {
                // console.log(current.join(''))
                return true
            }
        }
    }
    return false;
}

export const isSignFits = (bCurrent: string, aWord: string): boolean => {
    if (aWord === bCurrent) {
        return true;
    }
    if (aWord === '?') {
        return true;
    }
    return false;
}

