/*Create an interface Product with:
id (number)
name (string)
price (number)
Write a function that takes Product and prints details. */

interface product{
    id:number;
    name:string;
    price:number;
};

function printProduct(p:product){
    console.log(`Product id:${p.id}`);
    console.log(`Product id:${p.name}`);
    console.log(`Product id:${p.price}`);
}
const pro1:product={
    id:101,
    name:"Laptop",
    price:33000
};

printProduct(pro1);


/* Create a type Employee and extend it into Manager using & (intersection).*/
type Employee={
    name:string,
    age:number,
    department:string
};

type Manager=Employee &{
  teamSize:number,
  level:string
};
const m1:Manager={
    name:"Rohan",
    age:89,
    department:"CSE",
    teamSize:6,
    level:"GM"
};
console.log(m1);

/*Write a function getLength(value: string | string[]) that returns length of:
string
array */

function getlength(value:string | string[]){
      return value.length;   
}

const x=getlength(['Aman','Mohan']);
console.log(x);
const y=getlength('Ayush');
console.log(y);

/*Create a function safeParse(input: string): unknown
Return parsed JSON using JSON.parse().
Then safely check if it has property "name". */

