// let student ={
//     "name":"Ram",
//     "city" : "Rewa",
//     "gender": "female",
//     address : function(){
//           console.log(`city = ${this.city}`);
//     }
// }
// student.city="indore";
// console.log(student.address());
// console.log(this);

function display(){
    let name='KAMLESH';
    console.log(`${this.name}`);
}

display();