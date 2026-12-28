class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;
        let seen = new Map();

        for(let c of s) {
            seen.set(c, (seen.get(c) || 0) + 1);
        }

        for(let c of t) {
            if(!seen.get(c)) return false;
            seen.set(c, seen.get(c) - 1);
            if(seen.get(c) === 0) seen.delete(c);
        }
        return seen.size === 0;

    }
}
