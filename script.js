let buttons = document.querySelector(".buttons")
let display = document.querySelector("#screen")

buttons.addEventListener("click", function(e){

    const isBtn = !!(e.target.closest("button"))
    
    if(!isBtn){
        return;
    }

    if(e.target.textContent === "="){
        calculate() 
        return  
    }
    if(e.target.textContent === "AC"){
        clearDisplay()
        return
    }
    if(e.target.textContent === "DEL"){
        if(display.value === "Invalid Operation"){
            clearDisplay()
        }else{
            removeLastCharacter()
        }
        return
    }
    if (display.value === "Invalid Operation"){
        clearDisplay()
    }
    appendToScreen(e.target.textContent)
})

function appendToScreen(inp){
    display.value += inp
}
function clearDisplay(){
    display.value = ""
}
function removeLastCharacter(){
    let current = display.value
    current = current.slice(0,-1)
    display.value = current
}
function calculate(){
    try{
        let ans = eval(display.value)
        display.value = ans
    }
    catch(err){
        display.value = "Invalid Operation"
    }
}