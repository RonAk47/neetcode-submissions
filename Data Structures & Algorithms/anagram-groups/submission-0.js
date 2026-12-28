class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groups = new Map();

        for (let s of strs) {
            const key = [...s].sort().join("");
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(s);
        }

        return [...groups.values()];
    }
}
