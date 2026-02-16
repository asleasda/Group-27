// 1)// შექმენი Promise, რომელიც resolve-დება 2 წამში ტექსტი
// თ:"Operation successful!" და გამოიტანე then-ით.

new Promise(resolve,reject)(()=>{
    setTimeout(()=>{
        resolve("Operation successful")
    },2000 )
})
// // გააკეთე Promise-ების ჯაჭვი:
// პირველი resolve იყოს "Step 1 done".
// მეორე then დაამატოს " -> Step 2 done".
// მესამე then დაამატოს " -> Step 3 done".
//  საბოლოოდ console.log-ში უნდა იყოს სრული ტექსტი.

new Promise((resolve,reject)=>{
    resolve("step 1")
}).then(()=>{
    return new Promise((resolve,reject)=>{
        resolve("step2")
    }).then(()=>{
        return new Promise((resolve,reject)=>{
            resolve("step3")
        })
    })
})