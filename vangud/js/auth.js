document.addEventListener('DOMContentLoaded', () => {
  const cadastroForm = document.getElementById('formCadastro');
  const loginForm = document.getElementById('formLogin');

  if (cadastroForm) {
    cadastroForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
      const novoUsuario = {
        nome: document.getElementById('nome').value.trim(),
        cpf: document.getElementById('cpf').value.trim(),
        whatsapp: document.getElementById('whatsapp').value.trim(),
        senha: document.getElementById('senha').value,
        foto: '',
        admin: false
      };

      if (usuarios.some((u) => u.whatsapp === novoUsuario.whatsapp)) {
        alert('Esse WhatsApp já está cadastrado.');
        return;
      }

      usuarios.push(novoUsuario);
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      localStorage.setItem('logado', JSON.stringify(novoUsuario));
      alert('Cadastro realizado com sucesso!');
      window.location.href = 'cliente.html';
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
      const usuario = usuarios.find(
        (u) => u.whatsapp === document.getElementById('loginWhats').value.trim() && u.senha === document.getElementById('loginSenha').value
      );

      if (!usuario) {
        alert('WhatsApp ou senha inválidos.');
        return;
      }

      localStorage.setItem('logado', JSON.stringify(usuario));
      if (usuario.admin) {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'cliente.html';
      }
    });
  }
});
