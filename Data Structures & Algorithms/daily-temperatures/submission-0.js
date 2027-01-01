class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(t) {
        const stack = [];
        const n = t.length;
        const res = new Array(n).fill(0);

        for (let i=0 ; i<n ; i++) {
            while (stack.length && t[i] > t[stack.at(-1)]) {
                const j = stack.pop();
                res[j] = i - j;
            }

            stack.push(i);
        }

        return res;
    }
}
