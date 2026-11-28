# Calculadora Web

**Aluno:** Samuel Araujo  
**RA:** 210025640

Calculadora feita em HTML, CSS e JavaScript puro, adaptada da calculadora que fizemos nas aulas de Android.

## Como executar

Basta baixar a pasta e abrir o arquivo `index.html` no navegador. Não precisa instalar nada.

## Justificativa da tecnologia: JavaScript puro

Escolhi JavaScript puro (sem Vue.js) pelos seguintes motivos:

- **O projeto é pequeno.** A calculadora tem uma tela só e um estado simples (valor atual, valor anterior e operador). Para isso, um framework seria mais complicado do que o necessário.
- **Funciona direto no navegador.** O enunciado pede que a aplicação rode sem instalar ferramentas. Com JavaScript puro não preciso de CDN, build ou internet.
- **Aprender o básico.** Usando só JavaScript, treinei na prática como o DOM funciona: selecionar elementos, tratar eventos de clique e de teclado e atualizar o visor.
- **Parecido com o Android.** Na calculadora do Android eu também guardava o estado em variáveis e atualizava a tela a cada clique. Em JavaScript puro a lógica ficou bem parecida.

O Vue.js seria uma boa escolha se o projeto crescesse (várias telas, muitos componentes), mas para esta atividade não vi necessidade.

## Funcionalidades

**Obrigatórias**
- Botões de 0 a 9
- Soma, subtração, multiplicação e divisão
- Botão `=` para calcular e botão `C` para limpar
- Números decimais (só aceita uma vírgula por número)
- Visor atualizado a cada clique
- Divisão por zero mostra uma mensagem de erro
- Layout responsivo (PC e celular)

**Opcionais**
- Apagar o último dígito (⌫)
- Uso pelo teclado do computador
- Porcentagem e raiz quadrada
- Tema claro e escuro
- Histórico das operações

## Teclas de atalho

| Tecla | Ação |
|---|---|
| `0` a `9` | Digita o número |
| `.` ou `,` | Vírgula decimal |
| `+` `-` `*` `/` | Operações |
| `Enter` ou `=` | Calcular |
| `Backspace` | Apagar último dígito |
| `Esc` | Limpar |
| `%` | Porcentagem |

## Decisões de implementação

- **Sem `eval()`:** cada conta é feita pela função `calcular(a, b, operador)`, que usa um `switch` com as quatro operações.
- **Estado guardado em um objeto:** `valorAtual`, `valorAnterior`, `operador`, `novaEntrada` e `emErro`.
- **Valor do visor como texto:** assim consigo controlar os dígitos e a vírgula (por exemplo, evitar `007` ou dois pontos no mesmo número).
- **Arredondamento:** usei `toPrecision(12)` para evitar resultados como `0,1 + 0,2 = 0,30000000000000004`.
- **Erros:** divisão por zero e raiz de número negativo mostram "Erro" no visor com uma mensagem explicando o motivo. Qualquer nova ação limpa o erro.

## Estrutura do projeto

```
calculadora/
├── index.html   estrutura da página
├── style.css    aparência e responsividade
├── script.js    lógica da calculadora
└── README.md
```
