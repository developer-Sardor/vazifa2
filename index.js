// console.log("boshlandi")
// setTimeout(()=>{
//     console.log("waiitng 3seconds")
// }, 3000)
// console.log("tugadi")

// let count = 1
// let timer = setInterval(()=> {
//     console.log("count:", count)
//     count++
//     if(count>5) clearInterval(timer)
// },2000)


// function calculate(a,b, callback) {
//     let result = a+b
//     callback(result)
// }
// calculate(5,2, (res)=> {
//     console.log("Result:" + res)
// })

// let promise = new Promise((resolve, reject)=>{
//     let success = true
//     if (success){
//         resolve("server is connecting")
//     }else{
//         reject("server is crushed")
//     }
// })
// promise
// .then((msg)=> console.log("ok", msg))
// .catch((err)=> console.log("error", err))
// .finally(()=> console.log("finished"))