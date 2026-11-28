const CORES_FESTA = [
  "#c9576f",
  "#e2c07c",
  "#2f5d50",
  "#2e4572",
  "#f0a6b4",
  "#8c2f45",
];
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

const el = (id) => document.getElementById(id);
const leitor = el("leitor");
const livroAberto = el("livro-aberto");

let livros = [];
let livroOrigem = null;
let ocupado = false;

function montarVaral() {
  const varal = document.querySelector(".varal");
  for (let i = 0; i < 9; i++) {
    const bandeira = document.createElement("span");
    bandeira.style.background = CORES_FESTA[i % CORES_FESTA.length];
    bandeira.style.animationDelay = `${i * -0.35}s`;
    varal.appendChild(bandeira);
  }
}

function montarEstante() {
  const estante = el("livros");
  livros.forEach((livro, i) => {
    const botao = document.createElement("button");
    botao.className = "livro";
    botao.style.setProperty("--cor", livro.cor);
    botao.setAttribute("aria-label", `Abrir o livro ${livro.titulo}`);
    botao.innerHTML = `<span class="lombada"></span>`;
    botao.firstChild.textContent = livro.titulo;
    botao.addEventListener("click", () => abrir(i, botao));
    estante.appendChild(botao);
  });
}

function mostrarFoto(src) {
  const foto = el("foto");
  foto.replaceChildren();
  foto.hidden = !src;
  if (!src) return;
  const img = new Image();
  img.alt = "Nós dois";
  img.onerror = () => (foto.hidden = true);
  img.src = src;
  foto.appendChild(img);
}

function espera(ms) {
  return new Promise((r) => setTimeout(r, semMovimento ? 0 : ms));
}

async function abrir(i, botao) {
  if (ocupado) return;
  ocupado = true;
  livroOrigem = botao;
  const livro = livros[i];

  livroAberto.style.setProperty("--cor", livro.cor);
  el("capa-titulo").textContent = livro.titulo;
  el("capa-sub").textContent = livro.subtitulo || "";
  el("pagina-titulo").textContent = livro.titulo;
  mostrarFoto(livro.foto);
  el("texto").textContent = livro.texto;
  el("assinatura").textContent = livro.assinatura || "";
  livroAberto.querySelector(".pagina").scrollTop = 0;

  botao.classList.add("puxando");
  await espera(280);

  leitor.hidden = false;
  leitor.offsetHeight;
  leitor.classList.add("visivel");
  el("fechar").focus({ preventScroll: true });

  await espera(550);
  livroAberto.classList.add("aberto");

  await espera(650);
  soltarConfete();
  ocupado = false;
}

async function fechar() {
  if (ocupado || leitor.hidden) return;
  ocupado = true;

  livroAberto.classList.remove("aberto");
  await espera(800);

  leitor.classList.remove("visivel");
  livroOrigem?.classList.remove("puxando");
  await espera(300);

  leitor.hidden = true;
  livroOrigem?.focus({ preventScroll: true });
  ocupado = false;
}

function soltarConfete() {
  if (semMovimento) return;
  const area = el("confete");
  for (let i = 0; i < 46; i++) {
    const p = document.createElement("i");
    p.style.background = CORES_FESTA[i % CORES_FESTA.length];
    if (i % 3 === 0) p.style.borderRadius = "50%";
    area.appendChild(p);

    const angulo = Math.random() * Math.PI * 2;
    const forca = 120 + Math.random() * 180;
    const dx = Math.cos(angulo) * forca;
    const dy = Math.sin(angulo) * forca - 80;
    const giro = (Math.random() - 0.5) * 900;

    p.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0) scale(.6)", opacity: 1 },
        {
          transform: `translate(${dx}px, ${dy}px) rotate(${giro / 2}deg) scale(1)`,
          opacity: 1,
          offset: 0.4,
        },
        {
          transform: `translate(${dx * 1.2}px, ${dy + 420}px) rotate(${giro}deg) scale(1)`,
          opacity: 0,
        },
      ],
      {
        duration: 1800 + Math.random() * 900,
        easing: "cubic-bezier(.2,.7,.4,1)",
      },
    ).onfinish = () => p.remove();
  }
}

el("fechar").addEventListener("click", fechar);
leitor.addEventListener("click", (e) => {
  if (e.target === leitor) fechar();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fechar();
});

async function iniciar() {
  montarVaral();
  try {
    const resposta = await fetch("mensagens.json", { cache: "no-store" });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const dados = await resposta.json();
    livros = dados.livros.slice(0, 3);
    el("nome").textContent = dados.aniversariante;
    document.title = `Feliz aniversário, ${dados.aniversariante}!`;
    montarEstante();
  } catch (erro) {
    console.error(erro);
    el("dica").textContent =
      "não consegui ler o mensagens.json (veja o README)";
  }
}

iniciar();
