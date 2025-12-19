/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    for (let i = 0; i < nums.length; i++) { 
        let nc = 0; //number count
        for (let j = 0; j < nums.length; j++) {
            if (nums[j] === nums[i]) {
                nc++;
            }
        }

        if (nc > nums.length / 2) {
            return nums[i]; 
        }
    }   
};