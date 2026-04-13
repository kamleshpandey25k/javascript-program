ar=[10,20,30,40]
let a = ar.map((value,idx ,ar)=>{
    console.log(`${value} , ${idx} , ${ar}`);

    return value;
}
)
console.log(ar);
// filter 

ar2=[10,20,30,40,50,60]
let arr2=ar2.filter((value)=>{
    return value>40;
})
console.log(arr2);