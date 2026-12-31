class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let low = prices[0];
        let best = 0;
        
        for (const p of prices) {
            low = Math.min(p, low);
            best = Math.max(best, p - low);
        }

        return best;
    }
}
