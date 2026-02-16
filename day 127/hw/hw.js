// // 1) 
// let p1 = new Promise((resolve,)=>{
//         setTimeout(()=>{
//             resolve("resolved")
//         },1000)
//     })
    
// let p2 = new Promise((reject,)=>{
//     setTimeout(()=>{
//         reject("rejected")
//     },2000)
// })

// let p3 = new Promise((resolve,)=>{
//     setTimeout(()=>{
//         resolve("resolved1")
//     },3000)
// })

// return Promise.all([p1,p2,p3])