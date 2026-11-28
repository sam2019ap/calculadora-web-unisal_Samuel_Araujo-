/* ==========================================================
   Calculadora - JavaScript puro
   Obs.: as contas NÃO usam eval(). Cada operação é feita
   pela função calcular(), que recebe dois números e um
   operador.
   ========================================================== */

// ---------- Estado da calculadora ----------
// valorAtual   -> o que está no visor (guardado como texto para controlar
//                 os dígitos e a vírgula)
// valorAnterior-> primeiro número da conta (guardado quando o operador é clicado)
// operador     -> "+", "-", "*" ou "/" (ou null se ainda não escolheu)
// novaEntrada  -> true quando o próximo dígito deve substituir o visor
//                 (logo depois de um operador ou de um resultado)
// emErro       -> true quando o visor está mostrando um erro
const estado = {
  valorAtual: "0",
  valorAnterior: null,
  operador: null,
  novaEntrada: false,
  emErro: false,
};

const MAX_DIGITOS = 15;
const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷" };
const historico = [];

// ---------- Elementos da página ----------
const visorValor = document.getElementById("visor-valor");
const visorConta = document.getElementById("visor-conta");
const visorAviso = document.getElementById("visor-aviso");
const teclado = document.getElementById("teclado");
const listaHistorico = document.getElementById("lista-historico");
const historicoVazio = document.getElementById("historico-vazio");

// ---------- Funções de apoio ----------

// Mostra o número com vírgula no lugar do ponto (padrão brasileiro)
function formatar(texto) {
  return String(texto).replace(".", ",");
}

// Evita resultados como 0.1 + 0.2 = 0.30000000000000004
// toPrecision(12) arredonda para 12 dígitos significativos
function arredondar(numero) {
  return parseFloat(numero.toPrecision(12));
}

// Realiza a operação matemática. Retorna null se for divisão por zero.
function calcular(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;
    default: return b;
  }
}

function mostrarErro(mensagem) {
  estado.valorAtual = "Erro";
  estado.valorAnterior = null;
  estado.operador = null;
  estado.novaEntrada = true;
  estado.emErro = true;
  visorAviso.textContent = mensagem;
}

// Se estava em erro, qualquer nova ação começa do zero
function sairDoErro() {
  if (estado.emErro) {
    estado.valorAtual = "0";
    estado.emErro = false;
    visorAviso.textContent = "";
  }
}

// ---------- Atualização do visor ----------
function atualizarVisor() {
  visorValor.textContent = formatar(estado.valorAtual);

  // Diminui a fonte conforme o tamanho do número
  const tamanho = estado.valorAtual.length;
  visorValor.classList.toggle("medio", tamanho > 9 && tamanho <= 13);
  visorValor.classList.toggle("pequeno", tamanho > 13);

  // Linha de cima: mostra "número operador" enquanto a conta está em andamento
  if (estado.operador !== null && estado.valorAnterior !== null) {
    visorConta.textContent =
      formatar(estado.valorAnterior) + " " + simbolos[estado.operador];
  } else {
    visorConta.textContent = "";
  }

  // Destaca o botão do operador selecionado
  document.querySelectorAll(".tecla-op").forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.op === estado.operador && estado.novaEntrada);
  });
}

// ---------- Ações da calculadora ----------

function digitar(digito) {
  sairDoErro();

  // Depois de um operador/resultado, começa um número novo
  if (estado.novaEntrada) {
    estado.valorAtual = digito;
    estado.novaEntrada = false;
  } else if (estado.valorAtual === "0") {
    estado.valorAtual = digito; // evita "007"
  } else if (estado.valorAtual.replace(/[-.]/g, "").length < MAX_DIGITOS) {
    estado.valorAtual += digito;
  }
  atualizarVisor();
}

function digitarDecimal() {
  sairDoErro();

  if (estado.novaEntrada) {
    estado.valorAtual = "0.";
    estado.novaEntrada = false;
  } else if (!estado.valorAtual.includes(".")) {
    estado.valorAtual += "."; // só permite um ponto por número
  }
  atualizarVisor();
}

function escolherOperador(op) {
  if (estado.emErro) return;

  // Se já existe uma conta pendente e o usuário digitou o segundo número,
  // resolve primeiro (ex.: 2 + 3 + ... vira 5 + ...)
  if (estado.operador !== null && !estado.novaEntrada) {
    const resultado = calcular(
      estado.valorAnterior,
      parseFloat(estado.valorAtual),
      estado.operador
    );
    if (resultado === null) {
      mostrarErro("Não é possível dividir por zero.");
      atualizarVisor();
      return;
    }
    estado.valorAtual = String(arredondar(resultado));
  }

  estado.valorAnterior = parseFloat(estado.valorAtual);
  estado.operador = op;
  estado.novaEntrada = true; // o próximo dígito começa o segundo número
  atualizarVisor();
}

function igual() {
  if (estado.emErro || estado.operador === null) return;

  const a = estado.valorAnterior;
  const b = parseFloat(estado.valorAtual);
  const resultado = calcular(a, b, estado.operador);

  if (resultado === null) {
    mostrarErro("Não é possível dividir por zero.");
    atualizarVisor();
    return;
  }

  const final = arredondar(resultado);
  adicionarAoHistorico(
    `${formatar(a)} ${simbolos[estado.operador]} ${formatar(b)} = ${formatar(final)}`
  );

  estado.valorAtual = String(final);
  estado.valorAnterior = null;
  estado.operador = null;
  estado.novaEntrada = true;
  atualizarVisor();
}

function limpar() {
  estado.valorAtual = "0";
  estado.valorAnterior = null;
  estado.operador = null;
  estado.novaEntrada = false;
  estado.emErro = false;
  visorAviso.textContent = "";
  atualizarVisor();
}

// Apaga o último dígito (opcional do enunciado)
function apagar() {
  if (estado.emErro) { limpar(); return; }
  if (estado.novaEntrada) return; // não apaga resultado de conta

  estado.valorAtual = estado.valorAtual.slice(0, -1);
  if (estado.valorAtual === "" || estado.valorAtual === "-") {
    estado.valorAtual = "0";
  }
  atualizarVisor();
}

// Porcentagem: com conta pendente (ex.: 200 + 10%) calcula 10% de 200;
// sem conta pendente, apenas divide o número por 100
function porcentagem() {
  if (estado.emErro) return;

  const atual = parseFloat(estado.valorAtual);
  let resultado;
  if (estado.operador !== null && estado.valorAnterior !== null) {
    resultado = (estado.valorAnterior * atual) / 100;
  } else {
    resultado = atual / 100;
  }
  estado.valorAtual = String(arredondar(resultado));
  estado.novaEntrada = false;
  atualizarVisor();
}

function raizQuadrada() {
  if (estado.emErro) return;

  const atual = parseFloat(estado.valorAtual);
  if (atual < 0) {
    mostrarErro("Não existe raiz quadrada de número negativo.");
    atualizarVisor();
    return;
  }
  const resultado = arredondar(Math.sqrt(atual));
  adicionarAoHistorico(`√${formatar(atual)} = ${formatar(resultado)}`);
  estado.valorAtual = String(resultado);
  estado.novaEntrada = true;
  atualizarVisor();
}

// ---------- Histórico ----------
function adicionarAoHistorico(texto) {
  historico.unshift(texto); // mais recente em cima
  desenharHistorico();
}

function desenharHistorico() {
  listaHistorico.innerHTML = "";
  historico.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listaHistorico.appendChild(li);
  });
  historicoVazio.style.display = historico.length ? "none" : "block";
}

document.getElementById("btn-limpar-historico").addEventListener("click", () => {
  historico.length = 0;
  desenharHistorico();
});

// ---------- Cliques nos botões ----------
// Um único listener no teclado: descobre qual botão foi clicado pelos data-*
teclado.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;

  if (botao.dataset.num !== undefined) digitar(botao.dataset.num);
  else if (botao.dataset.op !== undefined) escolherOperador(botao.dataset.op);
  else {
    switch (botao.dataset.acao) {
      case "decimal": digitarDecimal(); break;
      case "igual": igual(); break;
      case "limpar": limpar(); break;
      case "apagar": apagar(); break;
      case "porcentagem": porcentagem(); break;
      case "raiz": raizQuadrada(); break;
    }
  }
});

// ---------- Uso pelo teclado do computador ----------
document.addEventListener("keydown", (evento) => {
  const tecla = evento.key;

  if (tecla >= "0" && tecla <= "9") digitar(tecla);
  else if (tecla === "." || tecla === ",") digitarDecimal();
  else if (["+", "-", "*", "/"].includes(tecla)) {
    evento.preventDefault(); // "/" abre a busca rápida em alguns navegadores
    escolherOperador(tecla);
  }
  else if (tecla === "Enter" || tecla === "=") {
    evento.preventDefault(); // evita "clicar" de novo no botão focado
    igual();
  }
  else if (tecla === "Backspace") apagar();
  else if (tecla === "Escape") limpar();
  else if (tecla === "%") porcentagem();
});

// ---------- Tema claro/escuro ----------
const botaoTema = document.getElementById("btn-tema");

function aplicarTema(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  try { localStorage.setItem("tema-calculadora", tema); } catch (e) { /* ignora */ }
}

// Usa o tema salvo; se não houver, segue a preferência do sistema
let temaInicial = null;
try { temaInicial = localStorage.getItem("tema-calculadora"); } catch (e) { /* ignora */ }
if (!temaInicial) {
  temaInicial = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
aplicarTema(temaInicial);

botaoTema.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  aplicarTema(atual === "dark" ? "light" : "dark");
});

// ---------- Início ----------
atualizarVisor();
desenharHistorico();
