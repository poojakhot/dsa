
function largestOddNumber(num){
    let n = num.length - 1;

    while(n >= 0){
        if(Number(num[n]) % 2 !== 0){
            return num.substring(0, n+1);
        } 
        n--;
    }
    return "";
}

console.log(largestOddNumber("52")); //5
console.log(largestOddNumber("4206")); //""
console.log(largestOddNumber("35427")); //35427
console.log(largestOddNumber("")); //""