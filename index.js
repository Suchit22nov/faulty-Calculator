let random = Math.random()
let a = prompt("Enter first number")
let b = prompt("Enter operation")
let c = prompt("Enter second number")
let obj = {
    "+": "-",
    "-": "*",
    "*": "/",
    "/": "+"
}
let result = eval(a + obj[b] + c)
if (random < 0.5) {
    alert("The result is " + result)
} else {
    alert("The result is " + (result + 1))
}   