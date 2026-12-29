// Todo link com data-sistema leva para uma tela do sistema (ex.: #professionals).
const base = ENDERECO_DO_SISTEMA.replace(/\/+$/, '');
for (const link of document.querySelectorAll('[data-sistema]')) {
  link.href = base + '/' + link.dataset.sistema;
}

const ETAPAS = {
  cliente: [
    {
      curto: 'Pedir',
      titulo: 'Peça o serviço',
      texto:
        'Diga do que precisa, em qual cidade, quanto quer pagar e até quando. Se quiser, coloque fotos do local.',
      tela: 'Formulário de pedido, com a profissão, o que precisa ser feito e a cidade',
    },
    {
      curto: 'Escolher',
      titulo: 'Escolha com quem falar',
      texto:
        'Veja a nota, o que a pessoa sabe fazer e as fotos dos trabalhos. Você pode chamar direto ou esperar os preços chegarem.',
      tela: 'Perfil de uma pintora, com nota 4,5, serviços feitos e o botão Chamar',
    },
    {
      curto: 'Combinar',
      titulo: 'Combine na conversa',
      texto:
        'Mande texto, foto ou áudio e marque uma visita. Quando o preço e o prazo estiverem bons, é só aceitar.',
      tela: 'Conversa com o combinado de R$ 3.400 aceito pelos dois',
    },
    {
      curto: 'Acompanhar',
      titulo: 'Acompanhe até o fim',
      texto:
        'Veja quantos dias faltam. Quando o profissional avisar que terminou, você confere e confirma.',
      tela: 'Lista de pedidos, com um serviço em andamento e o prazo que falta',
    },
    {
      curto: 'Avaliar',
      titulo: 'Dê sua nota',
      texto: 'Sua nota ajuda a próxima pessoa a escolher bem. O profissional também avalia você.',
      tela: 'Lista de serviços terminados, com nota 5 em cada um',
    },
  ],
  profissional: [
    {
      curto: 'Aparecer',
      titulo: 'Monte seu perfil',
      texto: 'Conte o que você faz, há quantos anos trabalha e coloque fotos dos seus serviços.',
      tela: 'Perfil de uma pintora, com o que ela faz e há quantos anos trabalha',
    },
    {
      curto: 'Procurar',
      titulo: 'Ache trabalho perto de você',
      texto:
        'Cada pedido mostra quanto o cliente quer pagar, o prazo e a distância. Você escolhe os que valem a pena.',
      tela: 'Lista de trabalhos, com valor, cidade e prazo de cada um',
    },
    {
      curto: 'Combinar',
      titulo: 'Mande seu preço',
      texto: 'Converse, tire dúvidas e mande o preço. Você não paga nada pelo contato.',
      tela: 'Conversa com o cliente, com o preço combinado',
    },
    {
      curto: 'Fazer',
      titulo: 'Faça o serviço',
      texto:
        'O valor e o prazo ficam sempre à mão. Choveu ou faltou material? Peça mais dias pela conversa.',
      tela: 'Lista de serviços, com um em andamento e o prazo que falta',
    },
    {
      curto: 'Crescer',
      titulo: 'Ganhe sua nota',
      texto: 'O que o cliente escreve aparece no seu perfil e ajuda você a pegar o próximo serviço.',
      tela: 'Perfil com as notas e os comentários dos clientes',
    },
  ],
};

let lado = 'cliente';
let atual = 0;
const fita = document.querySelector('.fita');
const marcas = document.querySelector('.fita-marcas');
const painel = document.getElementById('etapa');
const imagem = painel.querySelector('img');
const proxima = painel.querySelector('[data-proxima]');

function desenharMarcas() {
  marcas.replaceChildren(
    ...ETAPAS[lado].map((etapa, indice) => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.id = 'marca-' + indice;
      botao.setAttribute('role', 'tab');
      botao.setAttribute('aria-controls', 'etapa');
      const numero = document.createElement('b');
      numero.textContent = indice + 1;
      const nome = document.createElement('span');
      nome.textContent = etapa.curto;
      botao.append(numero, nome);
      botao.addEventListener('click', () => mostrar(indice));
      return botao;
    }),
  );
}

function mostrar(indice) {
  atual = indice;
  const etapas = ETAPAS[lado];
  const etapa = etapas[indice];
  fita.style.setProperty('--ate', indice + 1);
  [...marcas.children].forEach((botao, posicao) => {
    botao.setAttribute('aria-selected', posicao === indice);
    botao.tabIndex = posicao === indice ? 0 : -1;
    botao.classList.toggle('alcancada', posicao <= indice);
  });
  painel.setAttribute('aria-labelledby', 'marca-' + indice);
  painel.querySelector('h3').textContent = etapa.titulo;
  painel.querySelector('p').textContent = etapa.texto;
  imagem.src = `imagens/${lado}-${indice + 1}.webp`;
  imagem.alt = etapa.tela;
  const seguinte = etapas[indice + 1];
  proxima.textContent = seguinte ? 'Próxima: ' + seguinte.curto.toLowerCase() : 'Ver do começo';
}

proxima.addEventListener('click', () => mostrar((atual + 1) % ETAPAS[lado].length));

// Setas andam pela trena, como em qualquer conjunto de abas.
marcas.addEventListener('keydown', (evento) => {
  const total = ETAPAS[lado].length;
  const destino = {
    ArrowRight: (atual + 1) % total,
    ArrowLeft: (atual - 1 + total) % total,
    Home: 0,
    End: total - 1,
  }[evento.key];
  if (destino === undefined) return;
  evento.preventDefault();
  mostrar(destino);
  marcas.children[destino].focus();
});

for (const botao of document.querySelectorAll('[data-lado]')) {
  botao.addEventListener('click', () => {
    lado = botao.dataset.lado;
    for (const outro of document.querySelectorAll('[data-lado]')) {
      outro.setAttribute('aria-pressed', outro === botao);
    }
    desenharMarcas();
    mostrar(0);
  });
}

desenharMarcas();
mostrar(0);

// Quando a pessoa chega perto da seção, deixa as outras telas prontas para trocar sem piscar.
new IntersectionObserver(
  ([entrada], observador) => {
    if (!entrada.isIntersecting) return;
    observador.disconnect();
    for (const quem of Object.keys(ETAPAS)) {
      for (let numero = 1; numero <= 5; numero++) {
        new Image().src = `imagens/${quem}-${numero}.webp`;
      }
    }
  },
  { rootMargin: '400px' },
).observe(fita);

// Movimentos que acontecem uma vez, quando a parte aparece na tela. Sem JavaScript, já fica pronto.
const aoVer = new IntersectionObserver(
  (entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (!isIntersecting) continue;
      target.classList.replace('espera', 'visto');
      aoVer.unobserve(target);
    }
  },
  { threshold: 0.4 },
);
for (const parte of document.querySelectorAll('[data-ao-ver]')) {
  parte.classList.add('espera');
  aoVer.observe(parte);
}
