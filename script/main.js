// masala 1

let n = 3
function getSum(n) {
    let toq = 1
    let juft = 1
    for (let i = 1; i <= n; i++) {
        toq = toq * (2 * i - 1)
        juft = juft * (2 * i)
    }

    return toq + juft
}
console.log(getSum(n));


// masala 5
let str = "Abdulaziz Programmer"
function switchLetters(str) {
    let result = ""
    for (let i = 0; i < str.length; i++) {
        let a = str[i]
        if (a == a.toUpperCase()) {
            result += a.toLowerCase()

        } else {
            result += a.toUpperCase()
        }
    }
    return result
}
console.log(switchLetters(str));

// masala 6
let obj = { a: 1, b: 2, c: 3 };
function changeObjToArr(obj) {
    let result = [];
    for (let key in obj) {
        result.push(key + obj[key]);
    }

    return result;
}
console.log(changeObjToArr(obj));

// masala 7
let students = [
    { name: "Jurabek", isGrant: false },
    { name: "Elbek", isGrant: true },
    { name: "Shamshod", isGrant: false },
    { name: "Kamola", isGrant: false },
    { name: "Gulnoza", isGrant: true },
    { name: "Savlatbek", isGrant: false },
]
function seperateStudents(students) {
    let result = {
        grant: [],
        contract: []
    }
    for (let i = 0; i < students.length; i++) {
        if (students[i].isGrant) {
            result.grant.push(students[i].name)
        }
        else {
            result.contract.push(students[i].name)
        }
    }
    return result
}
console.log(seperateStudents(students));

