let posMundo = 0;
let posY = 150;
let pulos = 2;

const mundo = document.getElementById('mundo');
const player = document.getElementById('player');

function mover(direcao) {
    const vel = 45;
    if (direcao === 'direita') posMundo -= vel;
    if (direcao === 'esquerda') posMundo += vel;
    if (direcao === 'subir') posY += vel;
    if (direcao === 'descer') posY -= vel;
    atualizar();
}

function pular() {
    if (pulos > 0) {
        posY += 150;
        pulos--;
        atualizar();
        setTimeout(() => {
            if (posY > 150) {
                posY = 150;
                pulos = 2;
                atualizar();
            }
        }, 400);
    }
}

function atualizar() {
    mundo.style.transform = `translateX(${posMundo}px)`;
    player.style.bottom = posY + "px";
}

function atacar() {
    player.style.filter = "brightness(2)";
    setTimeout(() => player.style.filter = "brightness(1)", 100);
}

window.addEventListener('keydown', (e) => {
    if (e.key === "ArrowRight") mover('direita');
    if (e.key === "ArrowLeft") mover('esquerda');
    if (e.key === "ArrowUp") mover('subir');
    if (e.key === "ArrowDown") mover('descer');
    if (e.key === " ") pular();
});
