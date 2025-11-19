// Time complexity: O(n)
// Space Complexity: O(1)
// Leetcode - 125
function validPalindrome(s) {
    s = s.toLowerCase();

    let left = 0, right = s.length-1;
    while(left < right){
        if(!s[left].match(/[a-z0-9]/i)) {
            left++;
        }
        else if(!s[right].match(/[a-z0-9]/i)){ 
            right--;
        }
        else if(s[left] == s[right]){
            left++;
            right--;
        }else{
            return false;
        }
    }
    return true;
}

console.log(validPalindrome("abcba"));
console.log(validPalindrome("A man, a plan, a canal: Panama"));
