class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    

    findMaxConsecutiveOnes(nums: number[]): number {
        let max = 0;
        let current = 0;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 1) {
                current++;
                max = Math.max(current, max);
            } else {
                current = 0;
            }
        }
        
        return max;
    }
}
