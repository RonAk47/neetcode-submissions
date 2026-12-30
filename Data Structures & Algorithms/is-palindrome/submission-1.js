class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const sanitizedStr = s.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
        let right = sanitizedStr.length-1;
        let left = 0;

        while (left < right) {
            if (sanitizedStr[left] !== sanitizedStr[right]) return false;
            left++;
            right--;
        }

        return true;
    }
}
