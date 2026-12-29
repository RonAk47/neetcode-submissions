class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let count = new Map();

        //Creating freq count for each number
        for (let n of nums) {
            const c = count.get(n) || 0;
            count.set(n, c + 1);
        }

        const buckets = [];

        for (const [n,c] of count) {
            (buckets[c] ||= []).push(n);
        }

        const res = []

        for (let i=nums.length ; i>0 ; i--) {
            for (const n of buckets[i] || []) {
                res.push(n);
                if (res.length === k) return res;
            }
        }

    }
}
