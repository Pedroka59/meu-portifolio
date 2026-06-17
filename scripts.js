document.addEventListener("DOMContentLoaded", () => {
    
    // Efeito Interativo 1: Menu Responsivo (Mobile)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Efeito Interativo 2: Toggle Tema Escuro / Claro
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeToggleBtn.textContent = '☀️ Tema Claro';
            } else {
                themeToggleBtn.textContent = '🌙 Tema Escuro';
            }
        });
    }

    // Validação do Formulário de Contato
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Evita recarregar a página
            
            let isValid = true;

            // Pega os campos
            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const mensagem = document.getElementById('mensagem');

            // Limpa erros anteriores
            document.getElementById('erro-nome').textContent = '';
            document.getElementById('erro-email').textContent = '';
            document.getElementById('erro-mensagem').textContent = '';

            // Valida Nome
            if (nome.value.trim() === '') {
                document.getElementById('erro-nome').textContent = 'O nome é obrigatório.';
                isValid = false;
            }

            // Valida E-mail (Verificação simples de formato)
            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                document.getElementById('erro-email').textContent = 'O e-mail é obrigatório.';
                isValid = false;
            } else if (!regexEmail.test(email.value.trim())) {
                document.getElementById('erro-email').textContent = 'Insira um e-mail válido.';
                isValid = false;
            }

            // Valida Mensagem
            if (mensagem.value.trim() === '') {
                document.getElementById('erro-mensagem').textContent = 'A mensagem não pode estar vazia.';
                isValid = false;
            }

            // Se tudo estiver certo, simula o envio
            if (isValid) {
                document.getElementById('sucesso-msg').style.display = 'block';
                form.reset(); // Limpa o formulário
                setTimeout(() => {
                    document.getElementById('sucesso-msg').style.display = 'none';
                }, 4000);
            }
        });
    }
});