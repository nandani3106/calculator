 let inputs = document.querySelectorAll(".num");   
 let a= document.getElementById("first-element");
let b= document.getElementById("second-element");

inputs.forEach(function(btn){                     
    btn.addEventListener("click", function(){     
       
       if(a.innerText===""){
        a.innerText= btn.innerText;
       }
       else if(b.innerText===""){
        b.innerText= btn.innerText;
       }
    });
});
 


 let add= document.getElementById("plus");
 add.addEventListener("click",function(){
    let i1= Number(a.innerText);
     let i2= Number(b.innerText);
      let c= i1+i2;
      document.getElementById("first-element").innerText= c;
      document.getElementById("second-element").innerText= "";
 });

  let subtract= document.getElementById("minus");
 subtract.addEventListener("click",function(){
    let i1= Number(a.innerText);
     let i2= Number(b.innerText);
      let c= i1-i2;
      document.getElementById("first-element").innerText= c;
      document.getElementById("second-element").innerText= "";
 });

  let multiple= document.getElementById("multiply");
 multiple.addEventListener("click",function(){
    let i1= Number(a.innerText);
     let i2= Number(b.innerText);
      let c= i1*i2;
      document.getElementById("first-element").innerText= c;
      document.getElementById("second-element").innerText= "";
 });

  let division= document.getElementById("divide");
 division.addEventListener("click",function(){
    let i1= Number(a.innerText);
     let i2= Number(b.innerText);
      let c= i1/i2;
      document.getElementById("first-element").innerText= c;
      document.getElementById("second-element").innerText= "";
 });

 let clr= document.getElementById("clear");
 clr.addEventListener("click",function(){
    document.getElementById("first-element").innerText= "";
    document.getElementById("second-element").innerText= "";
 })
