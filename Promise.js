// let pm=new Promise((resolve,reject)=>{
//         console.log("I am a promise");
//         reject("This is rejected");
//        //resolve("This is resolved");
// });

// pm.then((res)=>{
//   console.log(res);
// })
// pm.catch((er)=>{
//     console.log(er);
// });

function asyncFunc1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
             //console.log("..");
              resolve("Data 1");
        },2000);
       
      
    });
}

function asyncFunc2(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
         // console.log("Data 2");  
            resolve("Data 2");
        }, 2000);
    })
}
console.log("Getting data 1....");
let pm=asyncFunc1();
    pm.then((res)=>{
        console.log(res);
    
      let pm2=asyncFunc2();
          pm2.then(res=>{
            console.log(res);
          })
    }

    )
   

