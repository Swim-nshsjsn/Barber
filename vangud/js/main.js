document.addEventListener('DOMContentLoaded', () => {
  const servicosList = document.getElementById('servicosList');
  const feedbacksList = document.getElementById('feedbacksList');

  const renderServicos = () => {
    const servicos = JSON.parse(localStorage.getItem('servicos') || '[]');
    if (!servicosList) return;
    servicosList.innerHTML = servicos.map((servico) => `
      <article class="card">
        <h3>${servico.nome}</h3>
        <p>Preço a partir de R$ ${servico.preco}</p>
      </article>
    `).join('');
  };

  const renderFeedbacks = () => {
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    if (!feedbacksList) return;
    feedbacksList.innerHTML = feedbacks.length
      ? feedbacks.map((feedback) => `
        <article class="card">
          <h3>${feedback.cliente}</h3>
          <p>${feedback.comentario}</p>
          <strong>Nota: ${feedback.notaNumero || feedback.nota || '—'}/5</strong>
        </article>
      `).join('')
      : '<p class="hint">Ainda não há feedbacks cadastrados.</p>';
  };

  renderServicos();
  renderFeedbacks();
});
