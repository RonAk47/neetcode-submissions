class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let best = 0;
        let l = 0 , r = heights.length - 1;

        while (l < r) {
            let low = Math.min(heights[l], heights[r]);
            let area = low * (r-l);
            best = Math.max(area, best);

            if (heights[l] < heights[r]) l++;
            else r--;
        }

        return best;
    }
}
