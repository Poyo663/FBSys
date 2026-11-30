// login.js

const STORAGE_AUTH = 'fbsys_staff_session';

function showLoginError(message) {
    const errorBox = document.getElementById('login-error');
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
}

function hideLoginError() {
    const errorBox = document.getElementById('login-error');
    errorBox.classList.add('hidden');
}

async function handleLogin(event) {
    event.preventDefault();
    hideLoginError();

    const emailInput = document.getElementById('login-email').value.trim().toLowerCase();
    const passInput = document.getElementById('login-password').value.trim();
    const submitBtn = document.getElementById('btn-login-submit');
    const overlay = document.getElementById('loading-overlay');

    submitBtn.disabled = true;
    overlay.classList.remove('hidden');

    try {
        // TODO: Integrar POST de autenticação na API enviando { email: emailInput, senha: passInput }
        const responseOk = false; // Substituir pela validação da resposta da API
        const userData = null;    // Substituir pelos dados retornados pela API

        if (!responseOk) {
            overlay.classList.add('hidden');
            submitBtn.disabled = false;
            showLoginError('Usuário ou senha inválidos. Tente novamente.');
            return;
        }

        sessionStorage.setItem(STORAGE_AUTH, JSON.stringify(userData));
        window.location.href = 'cozinha.html';
    } catch (error) {
        overlay.classList.add('hidden');
        submitBtn.disabled = false;
        showLoginError('Erro ao conectar com o servidor. Tente novamente.');
    }
}