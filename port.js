const display= document.getElementById("display")

const botones= document.querySelectorAll(".btn")

const btnIgual= document.getElementById("igual")

const btnLimpiar= document.getElementById("limpiar")

let expresion= ""

botones.forEach(boton=>{

    boton.addEventListener("click",()=>{

        const valor= boton.textContent

        if(valor==="=" || valor==="C") return

        expresion+= valor

        display.value= expresion

    })
})

// Evaluar expresión

btnIgual.addEventListener("click",()=>{
    
    try{
        display.value= eval(expresion)
        
        expresion= display.value

    }catch{
        display.value= "error"
        
        expresion= ""
    }
})

btnLimpiar.addEventListener("click",()=>{
    
    expresion= ""
    
    display.value= ""

})