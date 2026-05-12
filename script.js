
function updateClock(){

    const now = new Date();

    let horas = String(now.getHours()).padStart(2, '0');
    let minutos = String(now.getMinutes()).padStart(2, '0');
    let segundos = String(now.getSeconds()).padStart(2, '0');

    const horario = `${horas}:${minutos}:${segundos}`;

    document.getElementById("clock").innerHTML = horario;
}

setInterval(updateClock, 1000);

updateClock();


function showAlert(){
    alert(" Você clicou no botão do relógio!");
}


setInterval(() => {

    const now = new Date();

    if(now.getMinutes() === 0 && now.getSeconds() === 0){
        alert(" Hora cheia!");
    }

}, 1000);


window.onload = function(){
    alert("Bem-vindo ao Relógio Digital!");
}