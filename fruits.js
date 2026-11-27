const cartBtn=document.getElementById("cartBtn");
const exit=document.getElementById("exit");
let acctBtn=document.getElementById("acctBtn");
let profileEixt=document.getElementById("profileEixt");


        // containers
const cartDrop=document.getElementById("cartDrop");
const acctDrop=document.getElementById("acctDrop");

    cartBtn.addEventListener("click",()=>{
        cartDrop.classList.add("appear");
    })

    exit.addEventListener("click",()=>{
        cartDrop.classList.remove("appear");
    });

    acctBtn.onclick=()=>{
        acctDrop.classList.add("drop");
    };

    profileEixt.onclick=()=>{
        acctDrop.classList.remove("drop")
    };

