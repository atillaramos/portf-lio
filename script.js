

const botaoTema = document.getElementById("tema");

if(localStorage.getItem("tema") === "claro"){
    document.body.classList.add("claro");
    botaoTema.textContent = "🌙";
}

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("claro");

    if(document.body.classList.contains("claro")){
        localStorage.setItem("tema", "claro");
        botaoTema.textContent = "🌞";
    }else{
        localStorage.setItem("tema", "escuro");
        botaoTema.textContent = "🌙";
    }
    

});