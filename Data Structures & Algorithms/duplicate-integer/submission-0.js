class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let m = new Map();

        for (let i = 0; i < nums.length; i++) {
            let n = nums[i];

            if (m.has(n)) {
                return true;
            }
            
            m.set(n, (m.get(n) ?? 0) + 1);
        }

        return false;
    }
}
