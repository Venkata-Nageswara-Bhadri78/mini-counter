let count = parseInt(document.getElementById("data").innerText);
//console.log(count);
let increment = 1;
document.getElementById("minus").addEventListener('click', ()=>{
    count -= increment;
    document.getElementById("data").innerText = count;
})

document.getElementById("plus").addEventListener('click', ()=>{
    count += increment;
    document.getElementById("data").innerText = count;
})

document.getElementById("input").addEventListener('input', ()=>{

    if(parseInt(document.getElementById("input").value) < 0){
        document.getElementById("input").value = Math.abs(document.getElementById("input").value);
    }
    if(parseInt(document.getElementById("input").value) == 0){
        document.getElementById("input").value = 1;
    }

    increment = parseInt(document.getElementById("input").value);

})
document.getElementById("reset").addEventListener('click', () =>{
    count = 0;
    increment = 1;
    document.getElementById("data").innerText = count;
    
    document.getElementById("input").value = 1;
    
})
