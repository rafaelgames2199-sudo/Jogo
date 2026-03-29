const playerEl = document.getElementById('player');
const cenario = document.getElementById('cenario-movel');

// Estado do Jogo
const game = {
    px: 50, py: 180,       // Posição X e Y
    speed: 5,             // Velocidade ao andar
    dy: 0,                // Velocidade vertical (pulo/queda)
    gravity: 0.8,         // Força da gravidade
    jumpForce: -14,       // Força do pulo
    jumpCount: 0,         // Contador para pulo duplo
    isMovingLeft: false,
    isMovingRight: false,
    onLadder: false,
    cameraX: 0
};

// Funções para os Botões (Suporta Mouse e Celular)
function bindButton(id, startFn, endFn) {
    const el = document.getElementById(id);
    el.addEventListener('mousedown', startFn);
    el.addEventListener('mouseup', endFn);
    el.addEventListener('touchstart', (e) => { e.preventDefault(); startFn(); });
    el.addEventListener('touchend', (e) => { e.preventDefault(); endFn(); });
}

// Configurar Movimentos
bindButton('btnDir', () => game.isMovingRight = true, () => game.isMovingRight = false);
bindButton('btnEsq', () => game.isMovingLeft = true, () => game.isMovingLeft = false);
bindButton('btnSub', () => game.onLadder = true, () => game.onLadder = false);

// Botão de Pulo (Clique Único)
document.getElementById('btnPul').addEventListener('mousedown', pular);
document.getElementById('btnPul').addEventListener('touchstart', (e) => { e.preventDefault(); pular(); });

function pular() {
    if (game.jumpCount < 2) {
        game.dy = game.jumpForce;
        game.jumpCount++;
        game.onLadder = false;
    }
}

// Botão de Ataque (Efeito Visual)
bindButton('btnAtq', () => {
    playerEl.style.filter = "brightness(1.5) sepia(1) hue-rotate(-50deg)";
}, () => {
    setTimeout(() => playerEl.style.filter = "none", 100);
});

// Loop Principal do Jogo
function update() {
    // 1. Movimentação Horizontal
    if (game.isMovingRight) {
        game.px += game.speed;
        playerEl.style.transform = "scaleX(1)"; // Olha para direita
    }
    if (game.isMovingLeft) {
        game.px -= game.speed;
        playerEl.style.transform = "scaleX(-1)"; // Olha para esquerda
    }

    // Limite para não sair do mapa pelo início
    if (game.px < 0) game.px = 0;

    // 2. Gravidade e Escada
    if (game.onLadder) {
        game.py -= 4; // Velocidade de subida
        game.dy = 0;
    } else {
        game.dy += game.gravity;
        game.py += game.dy;
    }

    // 3. Colisão com o Chão
    if (game.py > 185) {
        game.py = 185;
        game.dy = 0;
        game.jumpCount = 0;
    }

    // 4. Lógica da Câmera (Foca no personagem)
    // O valor 130 tenta manter o boneco centralizado na janelinha de 360px
    game.cameraX = game.px - 130;
    if (game.cameraX < 0) game.cameraX = 0;

    // 5. Aplicar no HTML
    playerEl.style.left = game.px + "px";
    playerEl.style.top = game.py + "px";
    cenario.style.transform = `translateX(${-game.cameraX}px)`;

    requestAnimationFrame(update);
}

// Inicia o jogo
update();
