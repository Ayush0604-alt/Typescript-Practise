console.log("script is connected");
const  x= document.getElementById("addBtn") as HTMLButtonElement;
const y=document.getElementById("taskInput") as HTMLInputElement;
const z=document.getElementById("taskList") as HTMLUListElement;
console.log(x,y,z);


x.addEventListener("click",()=>{
    const x1:string=y.value.trim();
    
    if(x1 === ""){
        alert("Please enter a task");
        return;
    }
    const li=document.createElement("li");
    li.textContent=x1;

    z.appendChild(li);

    y.value="";
})
