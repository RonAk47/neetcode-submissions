class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const count = {};
        let l = 0, maxF = 0, best = 0;

        for (let r=0 ; r<s.length ; r++) {
            let c = s[r];
            count[c] = (count[c] || 0 ) + 1;
            maxF = Math.max(maxF, count[c]);

            while (r - l + 1 - maxF > k) {
                count[s[l]]--;
                l++;
            }
            best = Math.max(best, r - l + 1);
        }

        return best;
    }
}
