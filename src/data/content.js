export const profile = {
  name: 'José Eugênio',
  title: 'Produtor Musical & Desenvolvedor Front-end',
  bio: 'Produzo música pop em todas as suas texturas, do Electro Pop ao Dark Pop, e levo a mesma atenção aos detalhes para o código. Entre sintetizadores, guitarra, violão, baixo e componentes React, construo ideias que soam bem e funcionam melhor ainda.'
};

export const social = {
  github: 'https://github.com/',
  instagram: 'https://www.instagram.com/',
  linkedin: 'https://www.linkedin.com/',
  youtube: 'https://www.youtube.com/'
};

export const socialLinks = [
  { key: 'github', label: 'GitHub', desc: 'Código e projetos em React', href: social.github },
  { key: 'instagram', label: 'Instagram', desc: 'Bastidores do estúdio e vídeos curtos', href: social.instagram },
  { key: 'linkedin', label: 'LinkedIn', desc: 'Trajetória e formação profissional', href: social.linkedin },
  { key: 'youtube', label: 'YouTube', desc: 'Referências, sessões e estudos', href: social.youtube }
];

export const navLinks = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre & Skills' },
  { id: 'projetos', label: 'Projetos & Instrumentais' },
  { id: 'contato', label: 'Contato' }
];

export const arrangement = [
  { name: 'Synth Pad', tone: 'violet', clips: [[0, 3.6], [4, 3.6]] },
  { name: 'Baixo', tone: 'cyan', clips: [[0.5, 3], [4, 4]] },
  { name: 'Teclado', tone: 'amber', clips: [[1, 2], [4.5, 1.5], [6.5, 1.5]] },
  { name: 'Guitarra clean', tone: 'cyan', clips: [[2, 2], [5, 3]] },
  { name: 'Violão', tone: 'amber', clips: [[0, 2], [6, 2]] },
  { name: 'React', tone: 'grey', clips: [[0, 1.5], [2, 1], [3.5, 2.5], [6.5, 1.5]] }
];

export const bioParagraphs = [
  'A produção musical é o meu centro. Componho e arranjo pop em suas variações, do Electro Pop ao Dark Pop, passando pelo Pop Alternativo e pelo Pop Trap, e também mergulho no Trap, no Funk Brasileiro e na Bossa Nova.',
  'Toco guitarra elétrica com foco em timbres limpos, violão, baixo e teclado, e passo boa parte do tempo moldando sons em sintetizadores.',
  'Tenho afinidade criativa com a confeitaria, que funciona como meu plano B: montar uma receita e montar um arranjo exigem a mesma paciência com proporções e detalhes.',
  'A tecnologia é o pilar profissional da minha carreira. Estudo React e front-end para construir interfaces claras e levo a mente analítica da programação para dentro do estúdio.'
];

export const musicGroups = [
  { title: 'Estilos', items: ['Electro Pop', 'Dark Pop', 'Pop Alternativo', 'Pop Trap', 'Trap', 'Funk Brasileiro', 'Bossa Nova'] },
  { title: 'Instrumentos e estúdio', items: ['Sound Design & Synths', 'Teclado', 'Guitarra Elétrica (acústico/clean)', 'Violão', 'Baixo', 'Mixagem'] }
];

export const devGroups = [
  { title: 'Front-end', items: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3 moderno'] },
  { title: 'Ferramentas e processo', items: ['Git e GitHub', 'Vite', 'UI/UX Design'] }
];

export const projects = [
  {
    id: 'synth',
    title: 'Synth Pad Polifônico',
    concept: 'Um sintetizador no navegador, com pads de acordes, teclado de uma oitava e quatro timbres gerados em tempo real, sem nenhum arquivo de áudio. O objetivo é permitir que qualquer pessoa teste harmonias e timbres direto na página.',
    learned: 'Aprendi a trabalhar com a Web Audio API: osciladores, filtros, envelopes de ataque e release, compressor e analisador, além de controlar o ciclo de vida do áudio dentro de hooks do React.',
    stack: ['React', 'Web Audio API', 'Canvas', 'CSS3'],
    actions: [
      { kind: 'anchor', label: 'Ver demonstração', href: '#laboratorio' },
      { kind: 'external', label: 'Código no GitHub', href: social.github }
    ]
  },
  {
    id: 'catalogo',
    title: 'Catálogo de Instrumentais e Beat Store UI',
    concept: 'Interface de loja de instrumentais com capas vetoriais, filtro por gênero e as informações técnicas de cada faixa: BPM, escala e instrumentos. Pensada para quando meus beats autorais forem publicados.',
    learned: 'Aprendi a modelar dados em um arquivo central, criar componentes reutilizáveis, gerar artes em SVG a partir de parâmetros e construir filtros acessíveis.',
    stack: ['React', 'SVG', 'CSS Grid', 'JavaScript ES6+'],
    actions: [
      { kind: 'anchor', label: 'Ver catálogo', href: '#galeria' },
      { kind: 'external', label: 'Código no GitHub', href: social.github }
    ]
  },
  {
    id: 'organizador',
    title: 'Organizador de Ideias e Estudos',
    concept: 'Aplicação para registrar ideias de composição, tarefas de mixagem e metas de estudo de programação em um só lugar, com categorias e acompanhamento de progresso.',
    learned: 'Aprendi gerenciamento de estado com useState, listas dinâmicas com chaves estáveis, formulários controlados e a importância de pensar na experiência de uso antes de escrever o código.',
    stack: ['React', 'Hooks', 'Git e GitHub', 'UI/UX'],
    actions: [
      { kind: 'toggle', label: 'Testar organizador' },
      { kind: 'external', label: 'Código no GitHub', href: social.github }
    ]
  }
];

export const genres = ['Todos', 'Dark Pop', 'Electro Pop', 'Pop Trap', 'Bossa Nova / Acústico'];

export const tracks = [
  { id: 't1', title: 'Eclipse Lento', genre: 'Dark Pop', bpm: 92, scale: 'Ré menor', instruments: 'Synths Analógicos + Baixo', duration: '3:24', seed: 0 },
  { id: 't2', title: 'Vidro Negro', genre: 'Dark Pop', bpm: 84, scale: 'Sol menor', instruments: 'Pads Sombrios + Guitarra Clean', duration: '3:08', seed: 2 },
  { id: 't3', title: 'Neon de Domingo', genre: 'Electro Pop', bpm: 118, scale: 'Lá menor', instruments: 'Arpejos de Synth + Bateria Eletrônica', duration: '3:02', seed: 1 },
  { id: 't4', title: 'Pista Vazia', genre: 'Electro Pop', bpm: 124, scale: 'Mi menor', instruments: 'Baixo Sintetizado + Vocal Chops', duration: '2:51', seed: 3 },
  { id: 't5', title: 'Ouro Fosco', genre: 'Pop Trap', bpm: 140, scale: 'Fá# menor', instruments: '808 + Hi-hats Rápidos + Synth Lead', duration: '2:37', seed: 0 },
  { id: 't6', title: 'Parede de Neon', genre: 'Pop Trap', bpm: 136, scale: 'Dó menor', instruments: '808 Deslizante + Pads', duration: '2:44', seed: 3 },
  { id: 't7', title: 'Café com Chuva', genre: 'Bossa Nova / Acústico', bpm: 72, scale: 'Dó maior', instruments: 'Violão & Guitarra Clean', duration: '3:30', seed: 0 },
  { id: 't8', title: 'Varanda de Domingo', genre: 'Bossa Nova / Acústico', bpm: 88, scale: 'Lá menor', instruments: 'Violão + Baixo + Teclado', duration: '3:12', seed: 2 }
];

export const subjects = ['Produção musical', 'Mixagem e masterização', 'Desenvolvimento web', 'Outro assunto'];
