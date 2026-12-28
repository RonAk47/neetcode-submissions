class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let seen = new Set();
        for (let num of nums) {
            seen.add(num);
        }

        if (nums.length === seen.size) return false;

        return true;
    }
}
