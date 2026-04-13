student={
    "name":"Ram",
    "age":20,
     "gender":"Male",
     "city" : "Rewa",
     display:function(){
        console.log(this.name)
        console.log(this.age)
     }
}
console.log(student)
console.log(student.name)
console.log(student.age)
console.log(student.gender)
console.log(student.city)

console.log(student["name"])
console.log(student["age"])

console.log("++++++++++")
student.display();
student["email"]="usser@gmail.com"
console.log(student)
delete student.age
delete student.email
console.log(student)

