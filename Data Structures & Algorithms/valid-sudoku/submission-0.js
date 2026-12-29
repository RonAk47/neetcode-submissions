class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let seen = new Set();

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                let v = board[r][c];
                if (v === ".") continue;
                let br = Math.floor(r / 3);
                let bc = Math.floor(c / 3);

                let keys = [`r${r}:${v}`, `c${c}:${v}`, `b${br}${bc}:${v}`];

                for (const k of keys) {
                    if (seen.has(k)) {
                        return false;
                    }
                    seen.add(k);
                }
            }
        }

        return true;
    }
}
