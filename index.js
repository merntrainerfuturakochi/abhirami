function sum(n1, n2) {
    return new Promise((res, rej) => {
        res(n1 + n2)
    })
}
function sub(n1, n2) {
    return new Promise((res, rej) => {
        res(n1 - n2)
    })
}
function multi(n1, n2) {
    return new Promise((res, rej) => {
        res(n1 * n2)
    })
}
function division(n1, n2) {
    return new Promise((res, rej) => {
        res(n1 / n2)
    })
}

sum(10, 21).then((add) => {
    console.log(add);
    return sub(add, 5)
}).then((sub) => {
    console.log(sub);
    return multi(sub, 17)
}).then((mul) => {
    console.log(mul);
    return division(mul, 2)
}).then((div) => {
    console.log(div);

})























