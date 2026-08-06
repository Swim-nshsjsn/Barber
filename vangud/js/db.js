(function () {
  const initialData = {
    usuarios: [],
    agendamentos: [],
    servicos: [
      {
        id: 1,
        nome: 'Corte Masculino',
        preco: 60,
        duracao: 'Estilo sharp com acabamento premium.',
        foto: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=80',
        imageFit: 'cover',
        zoom: 100,
        posX: 0,
        posY: 0
      },
      {
        id: 2,
        nome: 'Barba',
        preco: 50,
        duracao: 'Barba definida com precisão artesanal.',
        foto: 'https://images.unsplash.com/photo-1622288432480-065ae7ee810b?auto=format&fit=crop&w=800&q=80',
        imageFit: 'cover',
        zoom: 100,
        posX: 0,
        posY: 0
      },
      {
        id: 3,
        nome: 'Corte + Barba',
        preco: 100,
        duracao: 'Combo completo para presença impecável.',
        foto: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80',
        imageFit: 'cover',
        zoom: 100,
        posX: 0,
        posY: 0
      },
      {
        id: 4,
        nome: 'Corte Infantil',
        preco: 50,
        duracao: 'Atendimento acolhedor e moderno.',
        foto: 'https://images.unsplash.com/photo-1596200407223-29436410099d?auto=format&fit=crop&w=800&q=80',
        imageFit: 'cover',
        zoom: 100,
        posX: 0,
        posY: 0
      }
    ],
    barbeiros: [
      { id: 1, nome: 'Rafael', especialidade: 'Cortes modernos' },
      { id: 2, nome: 'Mika', especialidade: 'Barbas precisas' }
    ],
    produtos: [
      { id: 1, nome: 'Pomada', preco: 35 },
      { id: 2, nome: 'Shampoo', preco: 45 }
    ],
    feedbacks: []
  };

  const keys = Object.keys(initialData);
  keys.forEach((key) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(initialData[key]));
    }
  });

  const adminUser = {
    nome: 'Admin',
    cpf: '00000000000',
    whatsapp: 'admin',
    senha: 'admin123',
    foto: '',
    admin: true
  };

  const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  if (!usuarios.some((u) => u.whatsapp === adminUser.whatsapp)) {
    usuarios.push(adminUser);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
  }
})();
