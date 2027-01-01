class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];

        const mapping = {
            "{": "}",
            "(": ")",
            "[": "]"
        };

        for (const currBracket of s) {
            if (mapping[currBracket]) {
                stack.push(currBracket);
            } else {
                if (!stack.length || currBracket !== mapping[stack.pop()]) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
