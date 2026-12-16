let parent = document.getElementById("parent");
let btn = document.getElementById("btn");

parent.style.display='none';

setTimeout(()=>{
parent.style.display='block';
},3000);

btn.addEventListener("click", () => {
parent.style.display='none';
});
