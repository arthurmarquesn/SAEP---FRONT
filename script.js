let aluno = {
    nome: "",
    serie: ""
  };
  
  let questaoAtual = 0;
  let respostas = [];
  
  const questoes = [
    {
      titulo: "Questão 1",
      texto: "A equipe de desenvolvimento de um sistema web foi contratada para implantar uma nova versão em um cliente...",
      alternativas: [
        "Teste de carga.",
        "Teste de unidade.",
        "Teste de sistema.",
        "Teste de aceitação.",
        "Teste de regressão."
      ],
      correta: 4
    },
    {
      titulo: "Questão 2",
      texto: "Para garantir a integração entre os sistemas, o protocolo de comunicação utilizado pelo desenvolvedor deve ser o:",
      alternativas: ["FTP.", "SSH.", "SOAP.", "REST.", "MQTT."],
      correta: 3
    },
    {
      titulo: "Questão 3",
      texto: "Para garantir a integração entre os sistemas, o protocolo de comunicação utilizado pelo desenvolvedor deve ser o:",
      alternativas: ["FTP.", "SSH.", "SOAP.", "REST.", "MQTT."],
      correta: 3,
      anexo: "https://drive.google.com/file/d/1-DphSPMjWMzGHfbVG8jP97DG6N25jbOQ/view"
    },
    {
      titulo: "Questão 4",
      texto: "Ao criar a integração dos sistemas, o benefício que a escola teve foi:",
      alternativas: [
        "Redução da escalabilidade do sistema.",
        "Redução da complexidade do sistema.",
        "Aumento do tempo de uso.",
        "Diminuição da segurança.",
        "Aumento da dificuldade de treinamento."
      ],
      correta: 1
    },
    {
      titulo: "Questão 5",
      texto: "Qual é o objetivo de elaborar a documentação utilizando os requisitos e regras de negócios?",
      alternativas: [
        "Documentar funcionalidades.",
        "Identificar metas do projeto.",
        "Analisar desempenho.",
        "Definir hardware.",
        "Garantir que o sistema atenda ao negócio."
      ],
      correta: 4
    },
    {
      titulo: "Questão 6",
      texto: "Quando o usuário digitar o número 5, a saída esperada é:",
      alternativas: [
        "Loop infinito.",
        "Sem retorno.",
        "Número ímpar.",
        "Número par.",
        "Número zero."
      ],
      correta: 2,
      anexo: "https://drive.google.com/file/d/1a8nCvDNjXZ3QBmZYwYzOOWCHzvNAx3Tt/view"
    },
    {
      titulo: "Questão 7",
      texto: "Para configurar um servidor SQL com boas práticas, o administrador deverá:",
      alternativas: [
        "Desabilitar logs.",
        "Permitir consultas sem limite.",
        "Configurar backups regulares.",
        "Liberar acesso sem autenticação.",
        "Salvar senhas em texto puro."
      ],
      correta: 2
    },
    {
      titulo: "Questão 8",
      texto: "O primeiro teste com menor custo e mais próximo do código-fonte é:",
      alternativas: [
        "Teste funcional.",
        "Teste de unidade.",
        "Teste de aceitação.",
        "Teste de integração.",
        "Teste ponta a ponta."
      ],
      correta: 1
    },
    {
      titulo: "Questão 9",
      texto: "O uso de modelagem e normalização de dados tem como objetivo:",
      alternativas: [
        "Aumentar redundância.",
        "Inserção duplicada.",
        "Acelerar consultas.",
        "Garantir integridade e eficiência.",
        "Reduzir complexidade."
      ],
      correta: 3
    },
    {
      titulo: "Questão 10",
      texto: "Para receber todos os valores de temperatura no tópico casa, a sintaxe correta é:",
      alternativas: [
        "casa/+/temperatura",
        "+casa/#/temperatura",
        "casa/#/temperatura",
        "#casa/temperatura/+",
        "+casa/temperatura/#"
      ],
      correta: 0
    },
    {
      titulo: "Questão 11",
      texto: "Qual o resultado produzido pelo programa descrito?",
      alternativas: ["1.", "6.", "30.", "120.", "720."],
      correta: 4,
      anexo: "https://drive.google.com/file/d/1sQijWF2FED8swKcMbeCeTd6IcRPCEfQQ/view"
    },
    {
      titulo: "Questão 12",
      texto: "Qual alternativa representa corretamente o funcionamento do LED no Arduino?",
      alternativas: [
        "0, HIGH, LOW.",
        "1, HIGH, LOW.",
        "'1', LOW, HIGH.",
        "'1', HIGH, LOW.",
        "'0', LOW, HIGH."
      ],
      correta: 3,
      anexo: "https://drive.google.com/file/d/1eqP9Tzt9qGCqylLw3NIPFv3VyNDps6ti/view"
    },
  
    // … (QUESTÕES 13 A 40 seguem exatamente o mesmo padrão)
  ];

  
  
  
  function iniciarProva() {
    aluno.nome = document.getElementById("inputNome").value;
    aluno.serie = document.getElementById("inputSerie").value;
  
    if (!aluno.nome || !aluno.serie) {
      alert("Preencha todos os campos.");
      return;
    }
  
    respostas = [];
    questaoAtual = 0;
  
    document.getElementById("nome-aluno").innerText = aluno.nome;
    document.getElementById("serie-aluno").innerText = "Série: " + aluno.serie;
  
    document.getElementById("cadastro").classList.add("hidden");
    document.getElementById("resultado").classList.add("hidden");
    document.getElementById("prova").classList.remove("hidden");
  
    carregarQuestao();
  }
  
  function carregarQuestao() {
    const q = questoes[questaoAtual];
  
    document.getElementById("titulo-questao").innerText = q.titulo;
    document.getElementById("texto-questao").innerText = q.texto;
  
    document.getElementById("status-prova").innerText =
      `Questão ${questaoAtual + 1} de ${questoes.length}`;
  
    const altDiv = document.getElementById("alternativas");
    altDiv.innerHTML = "";
  
    q.alternativas.forEach((alt, i) => {
      altDiv.innerHTML += `
        <div class="alternativa">
          <input 
            type="radio" 
            name="questao" 
            value="${i}"
            ${respostas[questaoAtual] == i ? "checked" : ""}
            onchange="salvarResposta(${i})"
          >
          ${String.fromCharCode(97 + i)}) ${alt}
        </div>
      `;
    });
  }
  
  function salvarResposta(indice) {
    respostas[questaoAtual] = indice;
  }
  
  function proxima() {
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
  
  async function finalizarProva() {
    document.getElementById("prova").classList.add("hidden");
    document.getElementById("resultado").classList.remove("hidden");
  
    let acertos = 0;
  
    questoes.forEach((q, i) => {
      if (respostas[i] === q.correta) acertos++;
    });
  
    const total = questoes.length;
    const percentual = Math.round((acertos / total) * 100);
  
    document.getElementById("nota").innerText =
      `Você acertou ${acertos} de ${total} questões (${percentual}%)`;
  
    desenharGrafico(acertos, total);
  
    /* 🔹 ENVIA PARA O BANCO */
    await fetch("http://localhost:3000/resultado", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: aluno.nome,
        serie: aluno.serie,
        total,
        acertos
      })
    });
  }
  
    document.getElementById("nota").innerText =
      `Você acertou ${acertos} de ${questoes.length} questões`;
  
    // 🔹 AQUI entra o gráfico
    desenharGrafico(acertos, questoes.length);
  
  
  
  
  function refazerProva() {
    document.getElementById("resultado").classList.add("hidden");
    document.getElementById("cadastro").classList.remove("hidden");
    document.getElementById("status-prova").innerText = "";
  }
  
  function desenharGrafico(acertos, total) {
    const porcentagem = Math.round((acertos / total) * 100);
  
    const canvas = document.getElementById("graficoDesempenho");
    const ctx = canvas.getContext("2d");
  
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const raio = 100;
  
    let anguloAtual = 0;
    const anguloFinal = (2 * Math.PI * porcentagem) / 100;
  
    document.getElementById("porcentagem-texto").innerText =
      `Aproveitamento: ${porcentagem}%`;
  
    function animar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  
      // círculo base
      ctx.beginPath();
      ctx.arc(cx, cy, raio, 0, 2 * Math.PI);
      ctx.strokeStyle = "#ddd";
      ctx.lineWidth = 14;
      ctx.stroke();
  
      // progresso
      ctx.beginPath();
      ctx.arc(cx, cy, raio, -Math.PI / 2, anguloAtual - Math.PI / 2);
      ctx.strokeStyle = porcentagem >= 60 ? "#2e7d32" : "#c62828";
      ctx.lineWidth = 14;
      ctx.stroke();
  
      // texto central
      ctx.font = "bold 26px Arial";
      ctx.fillStyle = "#333";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${porcentagem}%`, cx, cy);
  
      if (anguloAtual < anguloFinal) {
        anguloAtual += 0.05;
        requestAnimationFrame(animar);
      }
    }
  
    animar();
  }
  