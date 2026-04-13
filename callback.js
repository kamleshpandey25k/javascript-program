function sum(a,b){
    //return a+b;
    console.log("hello this is sum functions");
}

function display(a,b, duSum){
             console.log(duSum(a,b));
}
display(10,20,sum);
setTimeout(sum,2000);
