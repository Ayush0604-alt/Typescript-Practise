/* Write a function formatInput(value: string | number)
Return string in format:
"STR-value" if string
"NUM-value" if number*/

function formatInput(value:string|number): string{
 if(typeof value==="string"){
    return `STR: ${value}`;
 }
 return `NUM: ${value}`;
}

console.log(formatInput(34));

/*Write a function calculateDiscount(price: number, discount?: number)
If discount not given, assume 10%.*/
// ? means the parameter is optional
function calculateDiscount(price:number,discount?:number){
    if(discount!=null){
        let x:number;
        x=price-discount;
        console.log(`Discount is :${x}`);
        return;
    }
    console.log("discount is 10 %");
}

calculateDiscount(300);
calculateDiscount(800,90);

