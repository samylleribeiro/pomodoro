let tempoRestante = 25 * 60; // 1 minuto em segundos
let Intervalo = null;  // Variável para armazenar o intervalo
atualizarDisplay(); // Atualiza o display inicialmente
function atualizarDisplay() {
    const minutos = Math.floor(tempoRestante / 60);
    const segundos = tempoRestante % 60;
    document.getElementById("display").textContent = `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
}
function iniciar() {
    if (Intervalo) return; // Evita iniciar múltiplos intervalos

    Intervalo = setInterval(() => {
        if (tempoRestante <= 0) {
            clearInterval(Intervalo);
            Intervalo = null;
            new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg').play();
            document.getElementById("resultado").innerText = "Tempo esgotado! Hora de fazer uma pausa. ☕";
            return;
        }
        tempoRestante--;
        atualizarDisplay();
    }, 1000);
}
function pausar() {
    clearInterval(Intervalo);
    Intervalo = null;
    alert("Cronômetro pausado. Clique em Iniciar para continuar.");
}
function toggleDarkMode() {
    // liga e desliga o modo noturno
    document.body.classList.toggle("dark-mode");
       // 2. Pega o botão lá no HTML pelo ID dele
    let botao = document.getElementById("btn-noturno");   
    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; //  o botão vira Sol
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
    } 
}
function resetar() {
    clearInterval(Intervalo);
    Intervalo = null;
    tempoRestante = 25 * 60;
    atualizarDisplay();
    alert("Cronômetro resetado para 25:00.");
}