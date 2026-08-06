document.addEventListener('DOMContentLoaded', () => {
  const usuario = JSON.parse(localStorage.getItem('logado') || 'null');

  if (!usuario) {
    window.location.href = 'login.html';
    return;
  }

  if (usuario.admin) {
    window.location.href = 'admin.html';
    return;
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('logado');
      window.location.href = 'index.html';
    });
  }

  const perfilNome = document.getElementById('perfilNome');
  const perfilInfo = document.getElementById('perfilInfo');
  const perfilCpf = document.getElementById('perfilCpf');
  const perfilWhatsapp = document.getElementById('perfilWhatsapp');
  const perfilFoto = document.getElementById('perfilFoto');
  const topbarFoto = document.getElementById('topbarFoto');
  const topbarNome = document.getElementById('topbarNome');
  const fotoInput = document.getElementById('fotoInput');
  const servicoSelect = document.getElementById('servicoSelect');
  const barbeiroSelect = document.getElementById('barbeiroSelect');
  const slots = document.getElementById('slots');
  const agendamentosList = document.getElementById('agendamentosList');
  const feedbackBarbeiro = document.getElementById('feedbackBarbeiro');
  const feedbackForm = document.getElementById('formFeedback');

  const renderProfile = () => {
    perfilNome.textContent = usuario.nome;
    perfilInfo.textContent = 'Cliente VIP';
    perfilCpf.textContent = usuario.cpf;
    perfilWhatsapp.textContent = usuario.whatsapp;
    const foto = usuario.foto || 'https://via.placeholder.com/72';
    perfilFoto.src = foto;
    if (topbarFoto) topbarFoto.src = foto;
    if (topbarNome) topbarNome.textContent = usuario.nome;
  };

  const renderServices = () => {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    servicoSelect.innerHTML = '';
    servicos.forEach((servico) => {
      const option = document.createElement('option');
      option.value = servico.id;
      option.textContent = `${servico.nome} - R$ ${servico.preco}`;
      servicoSelect.appendChild(option);
    });
  };

  const renderBarbeiros = () => {
    const barbeiros = JSON.parse(localStorage.getItem('barbeiros') || '[]');
    barbeiroSelect.innerHTML = '';
    feedbackBarbeiro.innerHTML = '';
    barbeiros.forEach((barbeiro) => {
      const option = document.createElement('option');
      option.value = barbeiro.id;
      option.textContent = `${barbeiro.nome} · ${barbeiro.especialidade}`;
      barbeiroSelect.appendChild(option.cloneNode(true));
      feedbackBarbeiro.appendChild(option.cloneNode(true));
    });
  };

  const renderSlots = () => {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const today = new Date();
    const dates = [];
    for (let i = 0; i < 4; i += 1) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }

    slots.innerHTML = '';
    dates.forEach((date) => {
      const label = document.createElement('div');
      label.className = 'card';
      label.innerHTML = `<h4>${date}</h4>`;
      const horarios = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'];
      horarios.forEach((hora) => {
        const ocupado = agendamentos.some((ag) => ag.data === date && ag.hora === hora);
        const button = document.createElement('button');
        button.className = 'slot';
        button.textContent = hora;
        button.disabled = ocupado;
        button.addEventListener('click', () => {
          if (ocupado) {
            alert('Horário indisponível');
            return;
          }
          const agendamento = {
            id: Date.now(),
            cliente: usuario.nome,
            whatsapp: usuario.whatsapp,
            data: date,
            hora,
            servicoId: servicoSelect.value,
            barbeiroId: barbeiroSelect.value
          };
          agendamentos.push(agendamento);
          localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
          renderSlots();
          renderAgendamentos();
          alert('Agendado com sucesso!');
        });
        label.appendChild(button);
      });
      slots.appendChild(label);
    });
  };

  const renderAgendamentos = () => {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const meus = agendamentos.filter((ag) => ag.whatsapp === usuario.whatsapp);
    agendamentosList.innerHTML = '';
    if (!meus.length) {
      agendamentosList.innerHTML = '<p>Você ainda não tem agendamentos.</p>';
      return;
    }
    meus.forEach((ag) => {
      const item = document.createElement('div');
      item.className = 'card';
      item.innerHTML = `<strong>${ag.data}</strong> às ${ag.hora}`;
      agendamentosList.appendChild(item);
    });
  };

  fotoInput?.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      usuario.foto = reader.result;
      localStorage.setItem('logado', JSON.stringify(usuario));
      const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
      const index = usuarios.findIndex((u) => u.whatsapp === usuario.whatsapp);
      if (index >= 0) {
        usuarios[index].foto = usuario.foto;
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
      }
      renderProfile();
      alert('Foto atualizada com sucesso!');
    };
    reader.readAsDataURL(file);
  });

  feedbackForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    feedbacks.push({
      cliente: usuario.nome,
      barbeiroId: feedbackBarbeiro.value,
      nota: feedbackBarbeiro.value ? feedbackBarbeiro.options[feedbackBarbeiro.selectedIndex].text : 'Sem barbeiro',
      comentario: document.getElementById('feedbackComentario').value,
      notaNumero: Number(document.getElementById('feedbackNota').value),
      data: new Date().toLocaleDateString('pt-BR')
    });
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
    alert('Feedback enviado com sucesso!');
    feedbackForm.reset();
  });

  if (window.location.hash === '#agendamento') {
    setTimeout(() => {
      document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }

  renderProfile();
  renderServices();
  renderBarbeiros();
  renderSlots();
  renderAgendamentos();
});
