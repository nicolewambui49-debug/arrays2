let arr = ["jacob", "mercy", "peter", "john"];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);

function removeCharacters(str) {
    return str.slice(1, -1);
}
console.log(removeCharacters("jacob"));
console.log(removeCharacters("mercy"));
console.log(removeCharacters("peter"));
console.log(removeCharacters("john"));

let arr2 =[34, 56, 78, 90]
function findsmallestNumber(arr2) {
    let smallest = arr2[0];
    for (let i = 1; i < arr2.length; i++) {
        if (arr2[i] < smallest) {
            smallest = arr2[i];
        }
    }
    return smallest;
}
console.log(findsmallestNumber(arr2));

accum("jacob");
accum("mercy");
accum("peter");
accum("john");

function accum(s) {
    let result =[];
    for (let i = 0; i < s.length; i++) {
        let char = s[i].toUpperCase();
        let repeatedChar = char + char.toLowerCase().repeat(i);
        result.push(repeatedChar);
    }
    return result.join("-");        
}   
console.log(accum("jacob"));
console.log(accum("mercy"));
console.log(accum("peter"));
console.log(accum("john"));
