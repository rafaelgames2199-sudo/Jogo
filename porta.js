const player = document.getElementById('player');
const mundo = document.getElementById('mundo');

let posX = 50; 
let velocidade = 0;
let cameraX = 0;

// Links atualizados: Porta 0 com Shield & Steel, Porta 1 com Menu
const linksPortas = [
    "file:///storage/emulated/0/OpenPlay/Shield%20%26%20Steel/indexShield%20%26%20Steel.html", // Porta 0
    "index.html",                                                                         // Porta 1
    "fase2.html",                                                                         // Porta 2
    "fase3.html"                                                                          // Porta 3
];

function iniciarMover(direcao) {
    velocidade = (direcao === 'dir') ? 7 : -7;
}

function pararMover() {
    velocidade = 0;
}

// Abre a porta se o jogador apertar o botão Y
function entrarNaPorta() {
    for (let i = 0; i < 4; i++) {
        let porta = document.getElementById('p' + i);
        let distancia = Math.abs(posX - porta.offsetLeft);
        if (distancia < 80) {
            window.location.href = linksPortas[i];
            return;
        }
    }
}

// Abre a porta se o jogador CLICAR/TOCAR na imagem (se estiver perto)
function cliqueNaPorta(indice) {
    let porta = document.getElementById('p' + indice);
    let distancia = Math.abs(posX - porta.offsetLeft);
    
    // Distância de 150px para permitir o clique no celular/PC com facilidade
    if (distancia < 150) {
        window.location.href = linksPortas[indice];
    }
}

function gameLoop() {
    // Movimento do Player
    posX += velocidade;
    if (posX < 0) posX = 0; 
    
    player.style.left = posX + "px";

    // Direção da imagem
    if (velocidade > 0) player.style.transform = "scaleX(1)";
    if (velocidade < 0) player.style.transform = "scaleX(-1)";

    // Câmera segue o player
    cameraX = posX - (window.innerWidth / 2) + 150;
    if (cameraX < 0) cameraX = 0; 
    
    mundo.style.transform = `translateX(${-cameraX}px)`;

    requestAnimationFrame(gameLoop);
}

gameLoop();
