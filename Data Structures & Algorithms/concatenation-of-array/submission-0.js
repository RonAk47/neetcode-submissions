class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let counter = 0;
        const arr = [];
        for (let i=0; i<nums.length*2; i++) {
            arr.push(nums[counter]);
            counter += 1;
            if (i === nums.length - 1) {
                counter = 0;
            }
        }
        return arr;
    }
}
