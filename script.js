document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-contato');
    const mensagemSucesso = document.getElementById('mensagem-sucesso');

    if (form) {
        form.addEventListener('submit', function(event) {
            // Impede o recarregamento padrão da página ao enviar o formulário
            event.preventDefault();

            // Pega os valores inseridos pelo usuário
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();

            if (nome && email) {
                // Modifica o texto e exibe a mensagem de sucesso
                mensagemSucesso.textContent = `Obrigado, ${nome}! O seu guia ecológico foi enviado para o e-mail: ${email}.`;
                mensagemSucesso.classList.remove('hidden');

                // Limpa os campos do formulário
                form.reset();

                // Faz a mensagem sumir suavemente após 6 segundos
                setTimeout(() => {
                    mensagemSucesso.classList.add('hidden');
                }, 6000);
            }
        });
    }
});