let aluno = { nome: "", serie: "" };
let questaoAtual = 0;
let respostas = [];

const questoes = [
    {
        titulo: "Questão 1",
        texto: "A equipe de desenvolvimento de um sistema web foi contratada para implantar uma nova versão em um cliente. Qual teste deve ser feito para garantir que funções antigas continuem operando?",
        alternativas: ["Teste de carga", "Teste de unidade", "Teste de sistema", "Teste de aceitação", "Teste de regressão"],
        correta: 4
    },
    {
        titulo: "Questão 2",
        texto: "Em sistemas distribuídos, o protocolo que foca em troca de mensagens leves para IoT (comum em Mecatrônica) é:",
        alternativas: ["FTP", "SSH", "SOAP", "MQTT", "HTTP"],
        correta: 3
    },
    {
        titulo: "Questão 3",
        texto: "Qual componente é responsável pelo controle lógico programável em um sistema automatizado?",
        alternativas: ["Resistor", "CLP / Arduino", "Cabo Flat", "Bateria", "Protoboard"],
        correta: 1
    },
    {
      titulo: "Questão 4",
      texto: "Estrutura de dados do tipo pilha tem por característica efetuar as operações de inserção e remoção de elementos sempre em uma extremidade chamada topo. O primeiro elemento inserido será o último a ser removido. Considerando as operações push() e pop(), qual alternativa representa corretamente o comportamento dessa estrutura?",
      alternativas: ["FIFO", "LIFO", "Ordenação crescente", "Fila circular", "Árvore binária"],
      correta: 1
  },
  {
      titulo: "Questão 5",
      texto: "Um técnico criou um teste de mesa para validar as saídas da variável 'n'. Ao depurar o código, qual sequência representa corretamente a sequência de Fibonacci?",
      alternativas: [
          "0, 1, 2, 3, 4, 5",
          "0, 1, 1, 2, 3, 5",
          "0, 0, 0, 1, 1, 2",
          "0, 1, 1, 1, 2, 3",
          "1, 2, 3, 4, 5, 6"
      ],
      correta: 2
  },
  {
      titulo: "Questão 6",
      texto: "Qual consulta SQL retorna todos os clientes com idade maior ou igual a 18 anos que morem em São Paulo?",
      alternativas: [
          "SELECT * FROM clientes WHERE idade > 18 AND cidade = 'São Paulo'",
          "SELECT * FROM clientes WHERE idade >= 18 OR cidade = 'São Paulo'",
          "SELECT * FROM clientes WHERE idade >= 18 AND cidade = 'São Paulo'",
          "SELECT * FROM clientes WHERE idade > 18 OR cidade LIKE '%São Paulo%'",
          "SELECT * FROM clientes WHERE idade > 18 OR cidade LIKE '%São Paulo%'"
      ],
      correta: 2
  },
  {
      titulo: "Questão 7",
      texto: "Um técnico executará o próprio teste e também corrigirá as falhas encontradas. Qual tipo de teste atende a esse planejamento?",
      alternativas: ["Carga", "Unitário", "Requisito", "Regressão", "Usabilidade"],
      correta: 1
  },
  {
      titulo: "Questão 8",
      texto: "Para redigir uma monografia conforme normas ABNT, qual software deve ser utilizado?",
      alternativas: [
          "Outlook",
          "Editor de vídeo",
          "Editor de textos",
          "Planilha eletrônica",
          "Apresentações digitais"
      ],
      correta: 2
  },
  {
      titulo: "Questão 9",
      texto: "A técnica de refatoração de software tem como objetivo:",
      alternativas: [
          "Garantir que o software não contenha erros",
          "Reescrever usando regras específicas",
          "Converter linguagem de programação",
          "Unificar partes do código em uma única seção",
          "Melhorar a estrutura interna sem alterar funcionalidade externa"
      ],
      correta: 4
  },
  {
      titulo: "Questão 10",
      texto: "Aplicações e sistemas operacionais são utilizados na documentação de sistemas web para:",
      alternativas: [
          "Facilitar organização e documentação do desenvolvimento",
          "Implementar novas funcionalidades",
          "Reduzir tempo de desenvolvimento",
          "Estimular desempenho do sistema",
          "Garantir segurança do sistema"
      ],
      correta: 0
  },
  {
      titulo: "Questão 11",
      texto: "Em uma solução de automação residencial com IoT, qual recurso é essencial para garantir interoperabilidade entre dispositivos?",
      alternativas: [
          "Disponibilidade de recursos de rede",
          "Interface de usuário",
          "Popularidade da linguagem",
          "Capacidade de processamento",
          "Compatibilidade de protocolos e formatos de dados"
      ],
      correta: 4
  }
  

    // Adicione as outras 37 questões seguindo este padrão
];

function iniciarProva() {
    const nome = document.getElementById("inputNome").value;
    const serie = document.getElementById("inputSerie").value;

    if (!nome || !serie) {
        alert("Por favor, preencha seu nome e selecione sua turma.");
        return;
    }

    aluno.nome = nome;
    aluno.serie = serie;

    // Atualiza Interface
    document.getElementById("nome-exibicao").innerText = aluno.nome;
    document.getElementById("serie-exibicao").innerText = aluno.serie;
    document.getElementById("cadastro").classList.add("hidden");
    document.getElementById("badge-aluno").classList.remove("hidden");
    document.getElementById("progresso-container").classList.remove("hidden");
    document.getElementById("prova").classList.remove("hidden");

    carregarQuestao();
}

function carregarQuestao() {
    const q = questoes[questaoAtual];
    const total = questoes.length;

    // Títulos e Textos
    document.getElementById("titulo-questao").innerText = q.titulo;
    document.getElementById("texto-questao").innerText = q.texto;
    document.getElementById("status-prova").innerText = `Questão ${questaoAtual + 1} de ${total}`;
    
    // Barra de Progresso
    const progresso = ((questaoAtual + 1) / total) * 100;
    document.getElementById("progress-fill").style.width = `${progresso}%`;

    // Renderizar Alternativas
    const container = document.getElementById("alternativas");
    container.innerHTML = "";

    q.alternativas.forEach((alt, i) => {
        const letra = String.fromCharCode(65 + i);
        const div = document.createElement("div");
        div.className = `alternativa ${respostas[questaoAtual] === i ? 'selected' : ''}`;
        div.onclick = () => selecionarOpcao(i);
        div.innerHTML = `
            <div class="alt-letter">${letra}</div>
            <span>${alt}</span>
        `;
        container.appendChild(div);
    });

    // Ajustar botão Próximo/Finalizar
    const btnNext = document.getElementById("btn-next");
    btnNext.innerHTML = questaoAtual === total - 1 ? 'Finalizar <i class="fa-solid fa-check-double"></i>' : 'Próxima <i class="fa-solid fa-arrow-right"></i>';
}

function selecionarOpcao(index) {
    respostas[questaoAtual] = index;
    const alts = document.querySelectorAll(".alternativa");
    alts.forEach((a, i) => a.classList.toggle("selected", i === index));
}

function proxima() {
    if (respostas[questaoAtual] === undefined) {
        alert("Selecione uma alternativa antes de prosseguir.");
        return;
    }

    if (questaoAtual < questoes.length - 1) {
        questaoAtual++;
        carregarQuestao();
    } else {
        finalizarProva();
    }
}

function anterior() {
    if (questaoAtual > 0) {
        questaoAtual--;
        carregarQuestao();
    }
}

function finalizarProva() {
  document.getElementById("prova").classList.add("hidden");
  document.getElementById("progresso-container").classList.add("hidden");
  document.getElementById("resultado").classList.remove("hidden");

  let acertos = 0;
  questoes.forEach((q, i) => {
      if (respostas[i] === q.correta) acertos++;
  });

  const total = questoes.length;
  const erros = total - acertos;
  const porcentagem = Math.round((acertos / total) * 100);

  // Atualizar métricas
  document.getElementById("metric-acertos").innerText = acertos;
  document.getElementById("metric-erros").innerText = erros;
  document.getElementById("metric-eficiencia").innerText = porcentagem + "%";

  // Nível de desempenho
  let nivel = "Insuficiente";
  if (porcentagem >= 85) nivel = "Excelente";
  else if (porcentagem >= 70) nivel = "Bom";
  else if (porcentagem >= 60) nivel = "Regular";

  document.getElementById("metric-desempenho").innerText = nivel;

  document.getElementById("nota-detalhada").innerHTML =
      `Parabéns, <strong>${aluno.nome}</strong>! Você acertou <strong>${acertos}</strong> de <strong>${total}</strong> questões.`;

  // Atualizar gráfico donut
  desenharGrafico(porcentagem);

  // Atualizar gráfico de barras
  document.getElementById("bar-acertos").style.width = porcentagem + "%";
  document.getElementById("bar-erros").style.width = (100 - porcentagem) + "%";
}


function desenharGrafico(porcentagem) {
    const canvas = document.getElementById("graficoDesempenho");
    const ctx = canvas.getContext("2d");
    const cor = porcentagem >= 60 ? "#00b894" : "#ff8c42";

    document.getElementById("porcentagem-texto").innerText = `${porcentagem}%`;
    document.getElementById("porcentagem-texto").style.color = cor;

    // Desenho Simples do Gráfico Circular (Donut)
    let cur = 0;
    function anim() {
        ctx.clearRect(0, 0, 220, 220);
        
        // Fundo
        ctx.beginPath();
        ctx.arc(110, 110, 90, 0, Math.PI * 2);
        ctx.strokeStyle = "#eee";
        ctx.lineWidth = 15;
        ctx.stroke();

        // Progresso
        ctx.beginPath();
        ctx.arc(110, 110, 90, -Math.PI/2, (-Math.PI/2) + (Math.PI * 2 * (cur/100)));
        ctx.strokeStyle = cor;
        ctx.lineWidth = 15;
        ctx.lineCap = "round";
        ctx.stroke();

        if (cur < porcentagem) {
            cur++;
            requestAnimationFrame(anim);
        }
    }
    anim();
}

function refazerProva() {
    location.reload(); // Maneira mais limpa de resetar o estado
}