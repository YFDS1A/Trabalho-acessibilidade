document.addEventListener('DOMContentLoaded', function () {
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const alternaContraste = document.getElementById('alterna-contraste');
    const body = document.body;

    const FONT_INCREMENT = 0.1;
    const MAX_FONT_SIZE = 1.5;
    const MIN_FONT_SIZE = 0.8;

    // Carregar tamanho da fonte do localStorage
    let tamanhoAtualFonte = parseFloat(localStorage.getItem('fontSize')) || 1;
    body.style.setProperty('--font-size', `${tamanhoAtualFonte}`);

    // Carregar estado do contraste do localStorage
    const contrasteAtivo = localStorage.getItem('altoContraste') === 'true';
    if (contrasteAtivo) {
        body.classList.add('alto-contraste');
    }

    // Abrir/fechar menu de acessibilidade
    botaoDeAcessibilidade.addEventListener('click', function () {
        opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
    });

    // Aumentar fonte
    aumentaFonteBotao.addEventListener('click', function () {
        if (tamanhoAtualFonte < MAX_FONT_SIZE) {
            tamanhoAtualFonte += FONT_INCREMENT;
            body.style.setProperty('--font-size', `${tamanhoAtualFonte}`);
            localStorage.setItem('fontSize', tamanhoAtualFonte);
        }
    });

    // Diminuir fonte
    diminuiFonteBotao.addEventListener('click', function () {
        if (tamanhoAtualFonte > MIN_FONT_SIZE) {
            tamanhoAtualFonte -= FONT_INCREMENT;
            body.style.setProperty('--font-size', `${tamanhoAtualFonte}`);
            localStorage.setItem('fontSize', tamanhoAtualFonte);
        }
    });

    // Alternar alto contraste
    alternaContraste.addEventListener('click', function () {
        body.classList.toggle('alto-contraste');
        const isContrasteAtivo = body.classList.contains('alto-contraste');
        localStorage.setItem('altoContraste', isContrasteAtivo);
    });

    // === ScrollReveal para animação de seções ===
    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal().reveal('#inicio', { delay: 500, distance: '50px', origin: 'bottom', easing: 'ease-in-out' });
        ScrollReveal().reveal('#banda', { delay: 500, distance: '50px', origin: 'bottom', easing: 'ease-in-out' });
        ScrollReveal().reveal('#galeria', { delay: 500, distance: '50px', origin: 'bottom', easing: 'ease-in-out' });
        ScrollReveal().reveal('#contato', { delay: 500, distance: '50px', origin: 'bottom', easing: 'ease-in-out' });
    }
});
