class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let newStr = '';
        let aLen = word1.length;
        let bLen = word2.length;

        for(let i=0 ; i<Math.max(aLen, bLen); i++) {
            if (i < aLen) newStr += word1[i];
            if (i < bLen) newStr += word2[i];
        }

        return newStr;
    }
}
