class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let out = "";

        for (const s of strs) {
            out += s.length + "#" + s;
        }

        return out;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;

        while (i < str.length ) {
            let j = i;
            while (str[j] !== '#') j++;
            
            let len = Number(str.slice(i,j));
            i = j + 1 + len;

            res.push(str.slice(j+1, i));
        }

        return res;
    }
}
