//Create a variable username of type string and assign your name
const username:string="Rai Singh";
console.log(username);


//Create a function add(a: number, b: number): number and return sum.
function add(a:number,b:number){
    return a+b;
}
const sum=add(9,7);
console.log(sum);


//Create an array marks of type number[] and store 5 marks
const arr:number[]=[1,2,3,4,5];
console.log(arr);


//Create a tuple studentInfo containing [string, number, boolean].
const tup:[string,number,boolean]=["Raj",45,true];//same type at same index
console.log(tup);


//Array and tupple are somewhat different.
/* Tuple is more strict compared to array :in an array you are suppose to store same type ,but you can store different type if explicitly mentioned ...In a tuple you have declare which type you have to store in the same sequence*/
const arr1:(number | string)[]=[45,"Ayush",89];//'|'  operator if number or string
console.log(arr1);//NO problem;


//Create a union type ID that can be string | number.Create a variable and test both cases.
let u:string|number;
u=45;
console.log(u);
u="Aman";
console.log(u);


/*Create a function printValue(value: string | number) that prints:

"String: value" if string

"Number: value" if number */
function printValue(value:string|number){
    if(typeof value==="string"){
      console.log(`String: ${value}`);//template literal 
      return;
    }
    console.log(`Number: ${value}`);
}
printValue("Akash");
printValue(67);

//Create an enum Role with values: Admin, Student, Mentor.
//enum:fixed set of values;
enum Role{
 Admin="Ram",
 Student="Mohan",
 Mentor="Shyam"

};
const myRole=Role.Admin;
console.log(myRole);

/*Create an interface User with:
name
age
email
Create one object of this type.*/
//no = note
interface Person{
    name:string;
    age:number;
    email:string;
}
//':' use this when assigning value to keys and '=' when assigning value to variable.
const newP:Person={
    name:"Ayush",
    age:45,
    email:"Google@mail"
};

