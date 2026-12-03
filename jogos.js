/* Jogos da central literária. Todas as jogadas acontecem localmente. */
(function () {
  'use strict';
  const acervo = {
    cora: ['Biblioteca Nacional', 'https://acervo.bn.gov.br/sophia_web/acervo/detalhe/1629461?i=1'],
    casa: ['Secretaria de Estado da Cultura de Goiás', 'https://goias.gov.br/cultura/governo-de-goias-lanca-vinhetas-do-ano-cora-coralina/'],
    leo: ['Universidade Federal de Goiás', 'https://ufg.br/n/172404-aprovado-titulo-doutora-honoris-causa-a-leodegaria-de-jesus?atr=pt-BR&locale=pt-BR'],
    hugo: ['Biblioteca Municipal de Torres', 'https://biblioteca.torres.rs.gov.br/autores/ramos-hugo-de-carvalho/'],
    elis: ['Academia Brasileira de Letras', 'https://www.academia.org.br/academicos/bernardo-elis/bibliografia'],
    coreto: ['Agenda Cultural da Prefeitura de Goiás', 'https://cultura.goias.go.gov.br/agenda/10'],
    patrimonio: ['Centro do Patrimônio Mundial da UNESCO', 'https://whc.unesco.org/en/list/993'],
  };
  const pistas = [
    {
      categoria: 'Pelos becos',
      pergunta: 'Em qual livro Cora Coralina leva os becos de Goiás já no título?',
      opcoes: ['Meu livro de cordel', 'Vintém de cobre', 'Poemas dos becos de Goiás e estórias mais', 'Os meninos verdes'],
      certa: 2, dica: 'A obra de estreia reúne poemas que olham de perto para o cotidiano.',
      leitura: 'Publicado pela primeira vez em 1965, o livro faz dos becos, de seus moradores e do cotidiano matéria de poesia.',
      fonte: 'cora',
    },
    {
      categoria: 'No Coreto',
      pergunta: 'Que dois nomes ganharam esculturas na Praça do Coreto em julho de 2026?',
      opcoes: ['Cora Coralina e Bernardo Élis', 'Leodegária de Jesus e Hugo de Carvalho Ramos', 'Regina Lacerda e Rosarita Fleury', 'Félix de Bulhões e Cora Coralina'],
      certa: 1, dica: 'A dupla inclui uma poeta e um autor de contos do sertão.',
      leitura: 'As esculturas de Leodegária e Hugo no Coreto e a de Cora Coralina junto à Ponte da Lapa formam um conjunto de três monumentos em duas paradas.',
      fonte: 'coreto',
    },
    {
      categoria: 'Primeira edição',
      pergunta: 'Qual foi o primeiro livro de Leodegária de Jesus?',
      opcoes: ['Primeira chuva', 'Coroa de lírios', 'Tropas e boiadas', 'Poemas dos becos de Goiás e estórias mais'],
      certa: 1, dica: 'Na grafia original de 1906, uma palavra do título era escrita com y.',
      leitura: 'Coroa de lírios saiu em 1906, com o título Corôa de Lyrios. A UFG reconhece Leodegária como a primeira mulher negra a publicar um livro de poesia no estado de Goiás.',
      fonte: 'leo',
    },
    {
      categoria: 'À beira d’água',
      pergunta: 'Que rio passa junto à Casa Velha da Ponte, hoje Museu Casa de Cora Coralina?',
      opcoes: ['Rio Araguaia', 'Rio das Almas', 'Rio Meia Ponte', 'Rio Vermelho'],
      certa: 3, dica: 'O próprio nome do rio guarda uma cor.',
      leitura: 'O Rio Vermelho atravessa a Cidade de Goiás. À sua margem fica a casa onde Cora nasceu, hoje um museu dedicado à escritora.',
      fonte: 'casa',
    },
    {
      categoria: 'Dois reconhecimentos',
      pergunta: 'Qual reconhecimento a Cidade de Goiás já possui desde 2001?',
      opcoes: ['Capital Mundial do Livro', 'Cidade Criativa da Literatura', 'Centro Histórico inscrito como Patrimônio Mundial', 'Cidade Criativa do Cinema'],
      certa: 2, dica: 'O título de 2001 se refere ao conjunto histórico, não ao campo criativo.',
      leitura: 'O Centro Histórico é Patrimônio Mundial desde 2001. Já a categoria Literatura da Rede de Cidades Criativas é uma candidatura, não um reconhecimento conquistado.',
      fonte: 'patrimonio',
    },
  ];
  const pares = [
    ['Cora Coralina', 'Poemas dos becos de Goiás e estórias mais', 'cora'],
    ['Leodegária de Jesus', 'Coroa de lírios', 'leo'],
    ['Hugo de Carvalho Ramos', 'Tropas e boiadas', 'hugo'],
    ['Bernardo Élis', 'O tronco', 'elis'],
  ];
  const livro = '<svg aria-hidden="true" viewBox="0 0 42 42" fill="none"><path d="M10 8h17a4 4 0 0 1 4 4v22H13a4 4 0 0 1-4-4V10c0-1 .4-2 1-2Z M9 29c1-2 2-3 5-3h17 M15 14h10 M15 19h8" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  const tocha = '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none"><path d="M18 14h12l-2 14h-8l-2-14Zm6 14v10m-5 0h10M17 14l7-5 7 5M24 9V5m-1 15h2M12 19H7m29 0h5M14 9l-3-3m23 3 3-3" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const source = k => '<a target="_blank" rel="noopener noreferrer" href="' + acervo[k][1] + '">' + acervo[k][0] + '</a>';
  const shuffle = array => {
    const result = array.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };
  const focus = el => { if (el) el.focus({preventScroll:true}); };

  window.jogosPage = function jogosPage() {
    const target = document.getElementById('main');
    if (!target) return;
    target.innerHTML = [
      '<div class="jl-wrap">',
      '<header class="jl-intro"><div><p class="jl-kicker">O recreio da candidatura</p>',
      '<h1>Brinque de ler<br>Vila Boa.</h1>',
      '<p>Becos, livros e gente que escreve: duas maneiras de descobrir a cidade sem sair da página.</p></div>',
      '<div class="jl-intro-stamp" aria-hidden="true">' + livro + '</div></header>',
      '<div class="jl-picker" role="group" aria-label="Escolher jogo">',
      '<button type="button" data-jl-mode="quiz" aria-pressed="true" aria-controls="jl-quiz">' + tocha + '<span><strong>Pistas de Vila Boa</strong><small>Quiz · 5 perguntas</small></span></button>',
      '<button type="button" data-jl-mode="memory" aria-pressed="false" aria-controls="jl-memory">' + livro + '<span><strong>Prateleira da memória</strong><small>Memória · 4 pares</small></span></button>',
      '</div>',
      '<section class="jl-board" id="jl-quiz" aria-label="Pistas de Vila Boa"></section>',
      '<section class="jl-board" id="jl-memory" aria-label="Prateleira da memória" hidden></section>',
      '<p class="jl-bottom"><a href="#mapa">Continue pelo mapa da cidade</a></p>',
      '</div>',
    ].join('');
    const quiz = target.querySelector('#jl-quiz');
    const memory = target.querySelector('#jl-memory');
    target.querySelectorAll('[data-jl-mode]').forEach(btn => btn.addEventListener('click', () => {
      const next = btn.dataset.jlMode;
      const isQuiz = next === 'quiz';
      quiz.hidden = !isQuiz;
      memory.hidden = isQuiz;
      target.querySelectorAll('[data-jl-mode]').forEach(k => k.setAttribute('aria-pressed', String(k === btn)));
      focus(target.querySelector(isQuiz ? '#jl-quiz-title' : '#jl-memory-title'));
    }));

    let idx = 0, total = 0;
    function drawQuiz(move = false) {
      const q = pistas[idx];
      if (!q) {
        quiz.innerHTML = '<p class="jl-kicker">Fim da rodada</p><h2 id="jl-quiz-title" tabindex="-1">Você fez ' + total + ' de ' + pistas.length + '.</h2><p>' + (total === pistas.length ? 'Todas as pistas encontradas. Agora experimente ligar as obras aos seus autores.' : 'Que tal voltar às pistas? Cada resposta abre uma porta para a história da cidade.') + '</p><button type="button" class="jl-primary" data-jl-restart>Jogar de novo</button>';
        quiz.querySelector('[data-jl-restart]').addEventListener('click', () => {idx=0; total=0; drawQuiz(true);});
        if (move) focus(quiz.querySelector('h2'));
        return;
      }
      quiz.innerHTML = [
        '<div class="jl-board-top"><p class="jl-kicker">' + q.categoria + '</p><p class="jl-counter">Pista ' + (idx + 1) + ' de ' + pistas.length + ' <span aria-hidden="true">·</span> ' + total + ' ' + (total === 1 ? 'acerto' : 'acertos') + '</p></div>',
        '<div class="jl-track" aria-hidden="true">' + pistas.map((_, i) => '<span class="' + (i <= idx ? 'jl-past' : '') + '"></span>').join('') + '</div>',
        '<h2 id="jl-quiz-title" tabindex="-1">' + q.pergunta + '</h2>',
        '<div class="jl-options">' + q.opcoes.map((v,i) => '<button type="button" class="jl-option" data-jl-choice="' + i + '"><span class="jl-letter" aria-hidden="true">' + 'ABCD'[i] + '</span><span>' + v + '</span></button>').join('') + '</div>',
        '<details class="jl-hint"><summary>Quero uma dica</summary><p>' + q.dica + '</p></details>',
        '<div class="jl-quiz-result" role="status" aria-live="polite"></div>',
        '<button type="button" class="jl-primary" data-jl-next hidden>' + (idx + 1 < pistas.length ? 'Próxima pista' : 'Ver resultado') + '</button>',
      ].join('');
      let answered = false;
      const next = quiz.querySelector('[data-jl-next]');
      next.addEventListener('click', () => {if(answered){idx++; drawQuiz(true);}});
      quiz.querySelectorAll('[data-jl-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const selected = Number(btn.dataset.jlChoice);
          const correct = selected === q.certa;
          if (correct) total++;
          quiz.querySelector('.jl-counter').innerHTML = 'Pista ' + (idx + 1) + ' de ' + pistas.length + ' <span aria-hidden="true">·</span> ' + total + ' ' + (total === 1 ? 'acerto' : 'acertos');
          quiz.querySelectorAll('[data-jl-choice]').forEach((b,i) => {
            b.setAttribute('aria-disabled','true');
            if (i === q.certa) { b.classList.add('jl-certa'); b.insertAdjacentHTML('beforeend','<small>Resposta</small>'); }
            else if (i === selected) { b.classList.add('jl-tentativa'); b.insertAdjacentHTML('beforeend','<small>Sua escolha</small>'); }
          });
          quiz.querySelector('.jl-hint').hidden = true;
          const box = quiz.querySelector('.jl-quiz-result');
          box.innerHTML = '<p><strong>' + (correct ? 'Acertou! ' : 'A resposta é: ' + q.opcoes[q.certa] + '. ') + '</strong>' + q.leitura + '</p><p class="jl-ref">Confira: ' + source(q.fonte) + '</p>';
          box.classList.add('jl-show');
          next.hidden = false;
          focus(next);
        });
      });
      if (move) focus(quiz.querySelector('h2'));
    }
    drawQuiz();

    let deck = [], turned = [], matched = new Set(), tries = 0, mismatch = false;
    function newMemory(move = false) {
      deck = shuffle(pares.flatMap((pair,id) => [
        {id, caption:pair[0], kind:'Autoria'}, {id,caption:pair[1],kind:'Obra'},
      ]));
      turned = []; matched = new Set(); tries = 0; mismatch = false;
      memory.innerHTML = [
        '<div class="jl-board-top"><p class="jl-kicker">Livros e seus autores</p><p class="jl-counter" id="jl-memory-count"></p></div>',
        '<h2 id="jl-memory-title" tabindex="-1">Prateleira da memória</h2>',
        '<p>Vire duas cartas por vez. Um par é uma obra e quem a escreveu. Não tem cronômetro.</p>',
        '<div class="jl-deck">' + deck.map((_,i) => '<button type="button" class="jl-card" data-jl-card="' + i + '"></button>').join('') + '</div>',
        '<div class="jl-memory-status" role="status" aria-live="polite">Escolha uma carta para começar.</div>',
        '<div class="jl-memory-controls"><button type="button" class="jl-primary" data-jl-close hidden>Virar as cartas de volta</button><button type="button" class="jl-secondary" data-jl-shuffle>Embaralhar de novo</button></div>',
        '<details class="jl-hint"><summary>Acervos e referências</summary><ul>' + pares.map(x => '<li>' + x[0] + ' · ' + source(x[2]) + '</li>').join('') + '</ul></details>',
      ].join('');
      const btns = [...memory.querySelectorAll('[data-jl-card]')];
      const count = memory.querySelector('#jl-memory-count');
      const hint = memory.querySelector('.jl-memory-status');
      const close = memory.querySelector('[data-jl-close]');
      let lastFirst = null;
      const draw = () => {
        count.textContent = matched.size + ' de ' + pares.length + ' pares · ' + tries + (tries === 1 ? ' tentativa' : ' tentativas');
        btns.forEach((b,i) => {
          const c = deck[i], done = matched.has(c.id), flip = turned.includes(i);
          b.classList.toggle('jl-open', done || flip);
          b.classList.toggle('jl-matched', done);
          b.setAttribute('aria-disabled', String(done || flip || mismatch));
          if (done || flip) {
            b.setAttribute('aria-label', 'Carta ' + (i + 1) + ', ' + c.kind + ': ' + c.caption + (done ? ', par encontrado' : ''));
            b.innerHTML = '<small>' + (done ? 'Par encontrado · ' : '') + c.kind + '</small><span>' + c.caption + '</span>';
          } else {
            b.setAttribute('aria-label', 'Virar carta ' + (i + 1));
            b.innerHTML = livro + '<span class="jl-card-num" aria-hidden="true">' + (i + 1) + '</span>';
          }
        });
      };
      btns.forEach((btn,i) => btn.addEventListener('click', () => {
        if (mismatch || turned.includes(i) || matched.has(deck[i].id)) return;
        turned.push(i);
        const c = deck[i];
        if (turned.length === 1) {
          lastFirst = i;
          hint.textContent = c.kind + ': ' + c.caption + '. Escolha a segunda carta.';
        } else {
          tries++;
          const a = deck[turned[0]], b = deck[turned[1]];
          if (a.id === b.id) {
            matched.add(a.id);
            turned = [];
            const pair = pares[a.id];
            hint.textContent = matched.size === pares.length
              ? 'Prateleira completa em ' + tries + (tries === 1 ? ' tentativa.' : ' tentativas.') + ' Último par: ' + pair[0] + ' e ' + pair[1] + '.'
              : 'Par encontrado: ' + pair[0] + ' e ' + pair[1] + '.';
          } else {
            mismatch = true;
            hint.textContent = a.caption + ' e ' + b.caption + ' não formam um par. Quando quiser, vire as cartas de volta.';
            close.hidden = false;
          }
        }
        draw();
        if (mismatch) focus(close);
      }));
      close.addEventListener('click', () => {
        if (!mismatch) return;
        turned = []; mismatch = false; close.hidden = true;
        hint.textContent = 'Cartas viradas. Escolha um novo par.';
        draw();
        focus(btns[lastFirst]);
      });
      memory.querySelector('[data-jl-shuffle]').addEventListener('click', () => newMemory(true));
      draw();
      if (move) focus(memory.querySelector('h2'));
    }
    newMemory();
  };
})();
