class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];

        for (const token of tokens) {
            if (!"+*-/".includes(token)) {
                stack.push(Number(token));
                continue;
            }

            const b = stack.pop();
            const a = stack.pop();

            if (token === "+") stack.push(a+b);
            if (token === "*") stack.push(a*b);
            if (token === "-") stack.push(a-b);
            if (token === "/") stack.push(Math.trunc(a/b));
        }

        return stack[0];
    }
}
