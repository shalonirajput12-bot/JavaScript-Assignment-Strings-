console.log("Question 1")
let s1 = prompt("Enter the string")
console.log(`String is ${s1}`)
let aCount = 0;
let dCount = 0;

for(let i=0; i<s1.length;i++){
    if(s1.charAt(i) == "A"){
        aCount++;
    }else if(s1.charAt(i) == "D"){
        dCount++;
    }
}
let a = [aCount , dCount]
console.log("Array returned is ",a)



console.log("Question 2")

let s = prompt("Enter the string")
let freq = {}
let result = []

// frequency count
for(let ch of s){
    freq[ch] = (freq[ch] || 0) + 1
}

// store repeating characters
for(let key in freq){
    if(freq[key] > 1){
        result.push(key)
    }
}

console.log("Repeated characters are:", result)




console.log("Question 3")
let s = prompt("Enter the string")
console.log("Entered String is",s)
let vowel =0;
for(let i=0; i<s.length; i++){
    if(s.charAt(i) == "a"||s.charAt(i) == "A"||s.charAt(i) == "e"||s.charAt(i) == "E"||s.charAt(i) == "i"||s.charAt(i) == "I"||s.charAt(i) == "o"||s.charAt(i) == "O"||s.charAt(i) == "u"||s.charAt(i) == "U"){
        vowel++;
    }
}
console.log(`Number of vowels in the given string is ${vowel}`)



console.log("Question 4")
let st1 = prompt("Enter the string")
let st2 = prompt("Enter the string")
console.log("String 1 is",st1)
console.log("String 2 is",st2)
let coStr = st1.concat(st2)
console.log(`Combined String is ${coStr}`)




console.log("Question 5")
let stri = prompt("Enter the string")
console.log("Entered String is",stri)
console.log(`The length of the ${stri} is ${stri.length}`)



console.log("Question 6")
let gameStr = prompt("Enter the game String")
let countD = 0;
let countA = 0;
for(let i=0; i<gameStr.length; i++){
    if(gameStr.charAt(i) === "A"){
        countA++;
    }else if(gameStr.charAt(i) === "D"){
        countD++;
    }
}
if(countA > countD){
    console.log("Aditya")
}else if(countA == countD){
    console.log("Draw")
}else{
    console.log("Danish")
}




console.log("Question 7")
let str4 = prompt("Enter the string 1")
let str5 = prompt("Enter the string 2")
console.log(`String 1 is ${str4}`)
console.log(`String 2 is ${str5}`)
let joinedStr = str4.concat(str5)
console.log(`After joining the string becomes ${joinedStr}`)



console.log("Question 8")
let str3 = prompt("Enter the string")
console.log("Entered String is",str3)
let revStr ="";
for(let i=str3.length-1; i>=0; i--){
    revStr += str3.charAt(i);
}
if(revStr == str3){
    console.log("String is Palindrome")
}else{
    console.log("String is not Palindrome")
}




console.log("Question 9")
let string = prompt("Enter the string")
console.log("Entered String is ",string)
let string1 ="";
for(let i=string.length-1; i>=0; i--){
    string1 += string.charAt(i);
}
console.log(string1)




console.log("Question 10")
let str1 = prompt("Enter the string 1")
let str2 = prompt("Enter the string 2")
console.log(`First sring is ${str1}`)
console.log(`Another string is ${str2}`)
if(str1 === str2){
    console.log("Yes. They are same strings.")
}else{
    console.log("They are not same strings.")
}


console.log("Question 11")
let strin = prompt("Enter main string")
let pattern = prompt("Enter pattern")
let text = prompt("Enter replacement")

let result = ""
let i = 0

while(i < strin.length){
    if(strin.substring(i, i + pattern.length) === pattern){
        result += text
        i += pattern.length
    }else{
        result += strin[i]
        i++
    }
}

console.log("Updated String:", result)



console.log("Question 12")
let s = prompt("Enter the string")
let result = s.split(" ")
console.log(result)
for(let word of result){
    console.log(word)
}



console.log("Question 13")
let str = prompt("Enter the string")
console.log("String is",str);
let vowelCount=0;
let consCount = 0;
for(let i=0; i<str.length; i++){
    if(str.charAt(i)=="a" ||str.charAt(i)=="e"||str.charAt(i)=="i"||str.charAt(i)=="o"|| str.charAt(i)=="u"||str.charAt(i)=="A" ||str.charAt(i)=="E"||str.charAt(i)=="I"||str.charAt(i)=="O"|| str.charAt(i)=="U"){
        vowelCount++;
    }else{
        consCount++;
    }
}
console.log(`The number of vowels is ${vowelCount} and number of consonent is ${consCount}`)