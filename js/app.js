const formulario = document.querySelector("#form");
const mensajeEnviado = document.querySelector(".send-message");
const nombres = document.querySelector("#full-name");
const numeroTarjeta = document.querySelector("#card-num");
const mes = document.querySelector("#month");
const anio = document.querySelector("#year");
const cvc = document.querySelector("#cvc");

const cardRegex = /^\d{16}$/;
const cvRegex = /^\d{3}$/;

eventListeners();

function eventListeners(){
    formulario.addEventListener('submit', formularioEnviado);

    nombres.addEventListener('blur', ()=>validarCampo(nombres, {required:true, message: "Name is empty or invalid format"}));
    numeroTarjeta.addEventListener('blur', ()=>validarCampo(numeroTarjeta, {required:true, cardNumber:true, regex: cardRegex, message: "Wrong format, numbers only"}));
    mes.addEventListener('blur', ()=>validarCampo(mes, { month:true, message: "can't be blank"}));
    anio.addEventListener('blur', ()=>validarCampo(anio, { year:true, message:"can't be blank"}));
    cvc.addEventListener('blur', ()=>validarCampo(cvc, { cv:true, regex:cvRegex, message:"can't be blank"}));

}


function formularioEnviado(e){
    e.preventDefault();

    let isValidForm = true;

    if(!validarCampo(nombres, {required:true, message: "Name is empty or invalid format"})) isValidForm = false;
    if(!validarCampo(numeroTarjeta, { cardNumber:true, regex: cardRegex, message: "Wrong format, numbers only"})) isValidForm = false;
    if(!validarCampo(mes, { month:true, message: "can't be blank"})) isValidForm = false;
    if(!validarCampo(anio, { year:true, message:"can't be blank"})) isValidForm = false;
    if(!validarCampo(cvc, { cv:true, regex:cvRegex, message:"can't be blank"})) isValidForm = false;

    if(isValidForm){
        formulario.style.display = "none";
        mensajeEnviado.style.display = "block";
    }
    
}

function validarCampo(input, options = {}){
    let container = input.parentNode;
    const value = input.value.trim();

    //Names
    if(options.required && value === ""){
        showError(container, options.message);
        return false;
    }

    //cardNumber
    if(options.cardNumber){
        if(value === "" || isNaN(Number(value)) || !options.regex.test(value)){
            console.log('hola')
            showError(container, options.message);
            return false;
        }
    }

    //month
    if(options.month){
        const month = Number(value);
        container = input.parentElement.parentElement;

        if(value === "" || isNaN(month) || month<1 || month>12){
            showError(container, options.message || "Invalid month");
            return false;
        }
    }

    //year
    if(options.year){
        const year = Number(value);
        const currentYear = new Date().getFullYear()%100;
        container = input.parentElement.parentElement;

        if(value === "" || isNaN(year) || year<currentYear){
            showError(container,options.message || "Invalid Year");
            return false;
        }
    }

    //cvc
    if(options.cv){
        container = input.parentElement.parentElement;

        if(value === "" || !options.regex.test(value)){
            showError(container,options.message || "Invalid CVC");
            return false;
        }
    }

    cleanError(container);
    return true;
}


//functions helpers
function showError(container, message){
    container.classList.add("is-invalid");

    let error = container.querySelector("p");

    if(!error){
        error = document.createElement("p");
        error.classList.add("error");
        container.appendChild(error);
    }

    error.textContent = message;
}

function cleanError(container){
    container.classList.remove("is-invalid");

    const error = container.querySelector("p");
    if(error) error.remove();

}