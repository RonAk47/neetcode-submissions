class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const sanitizedStr = s.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
        const strLength = sanitizedStr.length;

        for (let i = 0; i < (strLength / 2); i++) {
            if (sanitizedStr[i] !== sanitizedStr[strLength - 1 - i]) {
                return false;
            }
        }
        return true;
        
    }
}
