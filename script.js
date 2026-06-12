// Monalisa Interativa - Arte com Canvas
// Cores originais da obra de Leonardo da Vinci

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Definir tamanho do canvas
canvas.width = 600;
canvas.height = 750;

// Cores originais da Monalisa
const cores = {
    pele: '#d4a574',
    pele_sombra: '#a0826d',
    cabelo: '#3d2817',
    olho_branco: '#e8d7c3',
    iris: '#5c4033',
    pupila: '#1a1410',
    boca: '#8b4545',
    sombra_face: '#c9a876',
    fundo_esquerdo: '#2c5f2d',
    fundo_direito: '#5c4033',
    roupa: '#5c3d2e',
    roupa_sombra: '#3d2817'
};

// Posição do mouse
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

// Event listener para movimento do mouse
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Função para desenhar o rosto
function desenharRosto() {
    // Cabeça (elipse)
    ctx.fillStyle = cores.pele;
    ctx.beginPath();
    ctx.ellipse(300, 250, 100, 140, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Sombras do rosto para dimensão
    ctx.fillStyle = cores.pele_sombra;
    ctx.beginPath();
    ctx.ellipse(260, 280, 50, 80, -0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // Nariz
    ctx.strokeStyle = cores.pele_sombra;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(300, 240);
    ctx.bezierCurveTo(300, 240, 305, 280, 300, 310);
    ctx.stroke();
}

// Função para desenhar os olhos
function desenharOlhos() {
    // Calcular ângulo dos olhos em relação ao cursor
    const olhoEsquerdoX = 260;
    const olhoEsquerdoY = 220;
    const olhoDireitoX = 340;
    const olhoDireitoY = 220;
    
    // Desenhar olho esquerdo
    desenharOlho(olhoEsquerdoX, olhoEsquerdoY, mouseX, mouseY);
    
    // Desenhar olho direito
    desenharOlho(olhoDireitoX, olhoDireitoY, mouseX, mouseY);
}

// Função auxiliar para desenhar um olho
function desenharOlho(olhoX, olhoY, mouseX, mouseY) {
    // Branco do olho
    ctx.fillStyle = cores.olho_branco;
    ctx.beginPath();
    ctx.ellipse(olhoX, olhoY, 20, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Calcular posição da pupila seguindo o mouse
    const distancia = Math.hypot(mouseX - olhoX, mouseY - olhoY);
    const angulo = Math.atan2(mouseY - olhoY, mouseX - olhoX);
    
    // Limitar a distância que a pupila se move (raio de movimento)
    const raioMovimento = 12;
    const pupilX = olhoX + Math.cos(angulo) * Math.min(distancia / 100, raioMovimento);
    const pupilY = olhoY + Math.sin(angulo) * Math.min(distancia / 100, raioMovimento);
    
    // Íris (cor dos olhos - castanha)
    ctx.fillStyle = cores.iris;
    ctx.beginPath();
    ctx.ellipse(pupilX, pupilY, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Pupila (preto)
    ctx.fillStyle = cores.pupila;
    ctx.beginPath();
    ctx.ellipse(pupilX + 3, pupilY - 2, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Reflexo da luz (brilho)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.arc(pupilX + 4, pupilY - 4, 3, 0, Math.PI * 2);
    ctx.fill();
}

// Função para desenhar a boca (sorriso mistério)
function desenharBoca() {
    ctx.strokeStyle = cores.boca;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.quadraticCurveTo(300, 360, 320, 355);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.quadraticCurveTo(300, 360, 280, 355);
    ctx.stroke();
    
    // Preenchimento suave da boca
    ctx.fillStyle = 'rgba(139, 69, 69, 0.3)';
    ctx.beginPath();
    ctx.quadraticCurveTo(300, 365, 320, 355);
    ctx.lineTo(280, 355);
    ctx.quadraticCurveTo(300, 365, 320, 355);
    ctx.fill();
}

// Função para desenhar o cabelo
function desenharCabelo() {
    ctx.fillStyle = cores.cabelo;
    
    // Parte frontal do cabelo (esquerda)
    ctx.beginPath();
    ctx.moveTo(200, 150);
    ctx.bezierCurveTo(200, 120, 240, 100, 260, 110);
    ctx.bezierCurveTo(240, 140, 220, 170, 200, 200);
    ctx.fill();
    
    // Parte frontal do cabelo (direita)
    ctx.beginPath();
    ctx.moveTo(400, 150);
    ctx.bezierCurveTo(400, 120, 360, 100, 340, 110);
    ctx.bezierCurveTo(360, 140, 380, 170, 400, 200);
    ctx.fill();
    
    // Topo da cabeça
    ctx.beginPath();
    ctx.ellipse(300, 120, 110, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Detalhes de cabelo (sombras)
    ctx.fillStyle = cores.cabelo;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.ellipse(280, 130, 40, 30, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
}

// Função para desenhar o corpo/roupa
function desenharCorpo() {
    ctx.fillStyle = cores.roupa;
    
    // Ombros e corpo
    ctx.beginPath();
    ctx.moveTo(200, 370);
    ctx.bezierCurveTo(180, 450, 200, 550, 250, 650);
    ctx.lineTo(350, 650);
    ctx.bezierCurveTo(400, 550, 420, 450, 400, 370);
    ctx.bezierCurveTo(350, 380, 300, 380, 200, 370);
    ctx.fill();
    
    // Sombras da roupa
    ctx.fillStyle = cores.roupa_sombra;
    ctx.beginPath();
    ctx.moveTo(200, 370);
    ctx.bezierCurveTo(190, 420, 195, 480, 220, 550);
    ctx.lineTo(250, 550);
    ctx.bezierCurveTo(230, 480, 210, 420, 200, 370);
    ctx.fill();
}

// Função para desenhar o fundo
function desenharFundo() {
    // Fundo esquerdo (mais verde/azulado - paisagem distante)
    ctx.fillStyle = cores.fundo_esquerdo;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(100, 100, 150, 200, 200, 400);
    ctx.lineTo(0, 750);
    ctx.lineTo(0, 0);
    ctx.fill();
    
    // Fundo direito (castanho/terra)
    ctx.fillStyle = cores.fundo_direito;
    ctx.beginPath();
    ctx.moveTo(600, 0);
    ctx.bezierCurveTo(500, 100, 450, 200, 400, 400);
    ctx.lineTo(600, 750);
    ctx.lineTo(600, 0);
    ctx.fill();
    
    // Detalhes de paisagem (linhas sutis)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.quadraticCurveTo(100, 150, 200, 300);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.quadraticCurveTo(500, 150, 400, 300);
    ctx.stroke();
}

// Função para desenhar as mãos
function desenharMaos() {
    ctx.fillStyle = cores.pele;
    
    // Mão esquerda
    ctx.beginPath();
    ctx.ellipse(220, 500, 25, 50, 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    // Mão direita
    ctx.beginPath();
    ctx.ellipse(380, 500, 25, 50, -0.2, 0, Math.PI * 2);
    ctx.fill();
    
    // Sombras das mãos
    ctx.fillStyle = cores.pele_sombra;
    ctx.beginPath();
    ctx.ellipse(215, 510, 15, 30, 0.2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(385, 510, 15, 30, -0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Função para desenhar as sobrancelhas
function desenharSobrancelhas() {
    ctx.strokeStyle = cores.cabelo;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    // Sobrancelha esquerda
    ctx.beginPath();
    ctx.quadraticCurveTo(260, 190, 280, 195);
    ctx.stroke();
    
    // Sobrancelha direita
    ctx.beginPath();
    ctx.quadraticCurveTo(340, 190, 320, 195);
    ctx.stroke();
}

// Função principal de desenho
function desenhar() {
    // Limpar canvas
    ctx.fillStyle = '#d4a89a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar elementos
    desenharFundo();
    desenharRosto();
    desenharCabelo();
    desenharSobrancelhas();
    desenharCorpo();
    desenharMaos();
    desenharBoca();
    desenharOlhos();
    
    // Continuar animação
    requestAnimationFrame(desenhar);
}

// Iniciar a animação
desenhar();
