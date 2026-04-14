// ===== PROJETOS =====
// Cada projeto agora tem: titulo, descricao, tecnologias e link
const projetos = [
  {
    titulo: "Projeto Portfólio",
    descricao: "Meu primeiro portfólio utilizando HTML, CSS e JavaScript.",
    tecnologias: ["HTML", "CSS", "JS"],
  link: "https://github.com/cicerodiego707-cloud/projetos-cicero"
  },
  {
    titulo: "Landing Page",
    descricao: "Página responsiva criada com Flexbox e Grid.",
    tecnologias: ["HTML", "CSS"],
    link: "https://github.com/cicerodiego707-cloud/projetos-cicero"
  },
  {
    titulo: "App Simples",
    descricao: "Aplicação simples utilizando JavaScript moderno.",
    tecnologias: ["HTML", "CSS", "JS"],
    link: "https://github.com/cicerodiego707-cloud/projetos-cicero/commits?author=cicerodiego707-cloud"
  },
  // ✅ NOVO — Projeto Integrador
  {
    titulo: "Projeto Integrador",
    descricao: "App de viagens desenvolvido em grupo com a turma. Projeto acadêmico com design de menu e tela principal.",
    tecnologias: ["HTML", "CSS"],
    link: "https://www.figma.com/make/jupvfUkrxti1ggPmW7oqpb/123.viajei.com?t=8cfsn1QSqc0SQsfZ-1"  // <- cole o link aqui
  }
];


// ===== RENDERIZAÇÃO DOS CARDS =====
const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  // Cria os badges de tecnologia
  const tags = projeto.tecnologias
    .map(t => `<span class="tag tag-${t}">${t}</span>`)
    .join("");

  // Cria o card
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${projeto.titulo}</h3>
    <p>${projeto.descricao}</p>
    <div class="tags">${tags}</div>
    <a class="card-link" href="${projeto.link}" target="_blank">Ver no GitHub</a>
  `;

  lista.appendChild(card);
});

// ===== FORMULÁRIO DE CONTATO =====
const btnEnviar = document.getElementById("btn-enviar");
const sucessoMsg = document.getElementById("sucesso");

btnEnviar.addEventListener("click", function () {
  const nome  = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg   = document.getElementById("msg").value.trim();

  // Validação simples
  if (!nome || !email || !msg) {
    alert("Por favor, preencha todos os campos antes de enviar.");
    return;
  }

  // Exibe mensagem de sucesso e limpa o formulário
  sucessoMsg.style.display = "block";
  document.getElementById("nome").value  = "";
  document.getElementById("email").value = "";
  document.getElementById("msg").value   = "";

  // Esconde a mensagem após 4 segundos
  setTimeout(() => {
    sucessoMsg.style.display = "none";
  }, 4000);
});
// ➕ BÔNUS — renderiza o card "sobre" via JS
const perfil = {
  curso: "Sistemas para Internet",
  inicio: "2024",
  idiomas: "Português, Inglês básico",
  habilidades: ["HTML", "CSS", "JavaScript"],
  localizacao: "Piauí, Brasil"
};

const card = document.getElementById("sobre-card");
card.innerHTML = `
  <ul>
    <li>🎓 Cursando ${perfil.curso}</li>
    <li>📅 Iniciou em: ${perfil.inicio}</li>
    <li>💬 Idiomas: ${perfil.idiomas}</li>
    <li>🛠️ Habilidades: ${perfil.habilidades.join(", ")}</li>
    <li>📍 ${perfil.localizacao}</li>
  </ul>
`;