// Para adicionar uma linguagem: acrescenta uma entrada aqui. Mais nada.
// Cada pergunta tem um `nivel`, que é o índice em `niveis`.
const QUIZZES = {
  javascript: {
    nome: "JavaScript",
    niveis: [
      "Fundamentos",
      "Controlo e funções",
      "Valores e referências",
      "Coerção, âmbito e closures",
      "Assincronia",
      "Dados e padrões",
      "Runtime"
    ],
    perguntas: [
      // ---------- Nível 0 ----------
      {
        nivel: 0,
        p: "O que é impresso?",
        code: 'let a = "5";\nconsole.log(a * 2);\nconsole.log(a + 2);',
        opcoes: ["10 e 52", "10 e 7", "52 e 52", "NaN e 52"],
        certa: 0,
        porque: "* força conversão numérica; + com string concatena."
      },
      {
        nivel: 0,
        p: "Qual é o valor de typeof null?",
        opcoes: ['"null"', '"object"', '"undefined"', '"boolean"'],
        certa: 1,
        porque: "Bug histórico do JS mantido por retrocompatibilidade."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "console.log(typeof NaN);",
        opcoes: ['"NaN"', '"number"', '"undefined"', '"object"'],
        certa: 1,
        porque: "NaN é um valor do tipo number que representa não-número."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "console.log(0.1 + 0.2 === 0.3);",
        opcoes: ["true", "false", "NaN", "Erro"],
        certa: 1,
        porque: "Vírgula flutuante IEEE-754: dá 0.30000000000000004."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: 'console.log("7" - "2");\nconsole.log("7" + "2");',
        opcoes: ['5 e "72"', "5 e 9", '"72" e "72"', 'NaN e "72"'],
        certa: 0,
        porque: "- só existe para números, logo converte. + prefere concatenar se houver string."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: 'console.log(Number(""), Number("  "), Number("a"));',
        opcoes: ["0 0 NaN", "NaN NaN NaN", "0 NaN NaN", "undefined undefined NaN"],
        certa: 0,
        porque: "String vazia ou só com espaços converte para 0. Texto não numérico dá NaN."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "let x;\nconsole.log(x, typeof x);",
        opcoes: ['null "object"', 'undefined "undefined"', 'undefined "object"', "ReferenceError"],
        certa: 1,
        porque: "Declarada sem inicializar vale undefined, e typeof undefined é a string \"undefined\"."
      },
      {
        nivel: 0,
        p: "O tipo pertence ao valor, não à variável, e só se conhece em execução. Como se chama?",
        opcoes: ["tipagem forte", "tipagem dinâmica", "inferência de tipos", "duck typing"],
        certa: 1,
        porque: "Tipagem dinâmica (dynamic typing). A mesma variável pode guardar tipos diferentes ao longo do programa."
      },

      // ---------- Nível 1 ----------
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "function f() { return\n  42;\n}\nconsole.log(f());",
        opcoes: ["42", "undefined", "Erro de sintaxe", "null"],
        certa: 1,
        porque: "Inserção automática de ponto e vírgula fecha o return antes do 42."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "for (let i = 0; i < 3; i++) {}\nconsole.log(i);",
        opcoes: ["3", "2", "undefined", "ReferenceError"],
        certa: 3,
        porque: "let tem âmbito de bloco: i só existe dentro do for."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "function soma(a, b = 2) { return a + b; }\nconsole.log(soma(1), soma(1, undefined), soma(1, null));",
        opcoes: ["3 3 1", "3 3 3", "3 NaN 1", "3 3 NaN"],
        certa: 0,
        porque: "O valor por omissão só entra com undefined. null passa e 1 + null dá 1."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "console.log(f(2));\nfunction f(x) { return x * 2; }",
        opcoes: ["4", "undefined", "ReferenceError", "TypeError"],
        certa: 0,
        porque: "Declarações de função sobem inteiras (hoisting), corpo incluído."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "for (let i = 0; i < 4; i++) {\n  if (i === 1) continue;\n  if (i === 3) break;\n  console.log(i);\n}",
        opcoes: ["0 1 2", "0 2", "0 2 3", "0 1 2 3"],
        certa: 1,
        porque: "continue salta a iteração, break termina o ciclo antes de imprimir o 3."
      },
      {
        nivel: 1,
        p: "Na chamada soma(1, 2), como se chamam o 1 e o 2?",
        opcoes: ["parâmetros", "argumentos", "operandos", "assinatura"],
        certa: 1,
        porque: "Parâmetros são os nomes na declaração; argumentos são os valores passados na chamada."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "function f() {}\nconsole.log(f());",
        opcoes: ["null", "undefined", "0", "Erro"],
        certa: 1,
        porque: "Função sem return devolve undefined."
      },

      // ---------- Nível 2 ----------
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "const n = [1, 2, 3];\nn.push(4);\nconsole.log(n.length);",
        opcoes: ["3", "4", "Erro: n é const", "undefined"],
        certa: 1,
        porque: "const impede reatribuir a variável, não mutar o objeto que ela aponta."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "const a = { n: 1 };\nconst b = a;\nb.n = 2;\nconsole.log(a.n);",
        opcoes: ["1", "2", "undefined", "Erro"],
        certa: 1,
        porque: "b copiou a referência, não o objeto. Há um só objeto em memória."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "const a = { x: { y: 1 } };\nconst b = { ...a };\nb.x.y = 9;\nconsole.log(a.x.y);",
        opcoes: ["1", "9", "undefined", "Erro"],
        certa: 1,
        porque: "O spread faz cópia superficial: a.x e b.x continuam a ser o mesmo objeto."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "console.log([1, 2, 3] === [1, 2, 3]);",
        opcoes: ["true", "false", "undefined", "Erro"],
        certa: 1,
        porque: "Objetos comparam-se por identidade de referência, não por conteúdo."
      },
      {
        nivel: 2,
        p: "O que faz Array.prototype.map?",
        opcoes: [
          "Altera o array original",
          "Devolve um array novo com o resultado da função",
          "Filtra elementos falsos",
          "Reduz o array a um valor"
        ],
        certa: 1,
        porque: "map não muta: devolve sempre um array novo do mesmo tamanho."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "const fns = [n => n + 1, n => n * 2];\nconsole.log(fns[1](fns[0](3)));",
        opcoes: ["7", "8", "9", "Erro"],
        certa: 1,
        porque: "Funções são valores: fns[0](3) dá 4, fns[1](4) dá 8."
      },
      {
        nivel: 2,
        p: "Dois nomes que apontam para o mesmo objeto em memória. Como se chama?",
        opcoes: ["cópia profunda", "aliasing", "clonagem", "imutabilidade"],
        certa: 1,
        porque: "Aliasing. Mutar por um dos nomes é visível pelo outro."
      },

      // ---------- Nível 3 ----------
      {
        nivel: 3,
        p: "Qual a diferença entre == e ===?",
        opcoes: [
          "Nenhuma, === é estilo",
          "== compara com coerção de tipo, === não",
          "=== compara referências, == valores",
          "== é só para números"
        ],
        certa: 1,
        porque: "=== exige mesmo tipo; == converte antes de comparar."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "console.log([1, 2, 3] + [4, 5]);",
        opcoes: ["[1,2,3,4,5]", '"1,2,34,5"', "15", "Erro"],
        certa: 1,
        porque: "+ converte ambos os arrays em string via join(',') e concatena."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "console.log(x);\nvar x = 1;\nconsole.log(y);\nlet y = 2;",
        opcoes: [
          "undefined e depois ReferenceError",
          "undefined e depois undefined",
          "ReferenceError logo na primeira linha",
          "1 e depois 2"
        ],
        certa: 0,
        porque: "var é içada e inicializada a undefined; let é içada mas fica na zona morta temporal."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);",
        opcoes: ["0 1 2", "3 3 3", "0 0 0", "2 2 2"],
        certa: 1,
        porque: "var tem âmbito de função: há um só i, que já vale 3 quando os timers correm."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "const o = {\n  n: 1,\n  normal() { return this.n; },\n  seta: () => this.n\n};\nconsole.log(o.normal(), o.seta());",
        opcoes: ["1 1", "1 undefined", "undefined 1", "Erro"],
        certa: 1,
        porque: "this de um método normal é o recetor da chamada. A arrow herda o this do sítio onde foi escrita."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: 'function P() {}\nP.prototype.d = 1;\nconst p = new P();\nconsole.log(p.d, p.hasOwnProperty("d"));',
        opcoes: ["1 true", "1 false", "undefined false", "Erro"],
        certa: 1,
        porque: "d é encontrado na cadeia de protótipos, mas não é propriedade própria da instância."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "console.log([] == false, [] === false);",
        opcoes: ["true false", "false false", "true true", "false true"],
        certa: 0,
        porque: "== converte [] para \"\" e depois para 0, igual a false. === falha logo no tipo."
      },
      {
        nivel: 3,
        p: "Uma variável let já existe mas não pode ser lida antes da declaração. Como se chama esse intervalo?",
        opcoes: ["hoisting", "zona morta temporal", "âmbito de bloco", "closure"],
        certa: 1,
        porque: "Zona morta temporal (temporal dead zone). Ler ali dá ReferenceError."
      },

      // ---------- Nível 4 ----------
      {
        nivel: 4,
        p: "O que é impresso?",
        code: 'setTimeout(() => console.log("A"), 0);\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");',
        opcoes: ["A B C", "C B A", "C A B", "B C A"],
        certa: 1,
        porque: "Síncrono primeiro, depois microtarefas (promessas), só no fim os timers."
      },
      {
        nivel: 4,
        p: "O que é impresso?",
        code: "async function f() { return 1; }\nconsole.log(f());",
        opcoes: ["1", "Promise { 1 }", "undefined", "Erro"],
        certa: 1,
        porque: "async embrulha sempre o retorno numa promessa. É preciso await ou .then para ver o 1."
      },
      {
        nivel: 4,
        p: "O que é impresso?",
        code: 'async function f() {\n  console.log("A");\n  await null;\n  console.log("B");\n}\nf();\nconsole.log("C");',
        opcoes: ["A B C", "A C B", "C A B", "B A C"],
        certa: 1,
        porque: "O corpo corre síncrono até ao await; o resto vira microtarefa e espera pela stack vazia."
      },
      {
        nivel: 4,
        p: "Qual a diferença entre Promise.all e Promise.allSettled?",
        opcoes: [
          "Nenhuma, allSettled é o nome novo",
          "all rejeita à primeira falha; allSettled espera por todas e devolve o estado de cada uma",
          "all corre em série, allSettled em paralelo",
          "allSettled só aceita promessas resolvidas"
        ],
        certa: 1,
        porque: "all é tudo-ou-nada. allSettled devolve sempre um array de {status, value|reason}."
      },
      {
        nivel: 4,
        p: "O que é impresso?",
        code: 'try {\n  Promise.reject("x");\n} catch (e) {\n  console.log("apanhado");\n}\nconsole.log("fim");',
        opcoes: ["apanhado e fim", "só fim", "só apanhado", "Erro de sintaxe"],
        certa: 1,
        porque: "try/catch só apanha erros síncronos. Uma rejeição precisa de .catch ou de await dentro do try."
      },
      {
        nivel: 4,
        p: "Tarefa que corre logo a seguir ao código síncrono, antes de qualquer timer. Como se chama?",
        opcoes: ["macrotarefa", "microtarefa", "callback", "tarefa de renderização"],
        certa: 1,
        porque: "Microtarefa (microtask). A fila de microtarefas é esvaziada por inteiro antes da próxima macrotarefa."
      },

      // ---------- Nível 5 ----------
      {
        nivel: 5,
        p: "O que é impresso?",
        code: "console.log([10, 9, 1].sort());",
        opcoes: ["[1, 9, 10]", "[1, 10, 9]", "[10, 9, 1]", "Erro"],
        certa: 1,
        porque: "sort() sem comparador converte tudo em string e ordena lexicograficamente."
      },
      {
        nivel: 5,
        p: "O que é impresso?",
        code: "console.log([[1, 2], [3]].reduce((a, b) => a.concat(b)));",
        opcoes: ["[1, 2, 3]", "[[1,2],[3]]", "6", "Erro"],
        certa: 0,
        porque: "Sem valor inicial, o primeiro elemento serve de acumulador e concat achata um nível."
      },
      {
        nivel: 5,
        p: "O que é impresso?",
        code: 'const m = new Map();\nm.set(1, "a");\nm.set("1", "b");\nconsole.log(m.size);',
        opcoes: ["1", "2", "0", "Erro"],
        certa: 1,
        porque: "Map compara chaves por identidade e preserva o tipo. Num objeto, ambas virariam a chave \"1\"."
      },
      {
        nivel: 5,
        p: "O que é impresso?",
        code: "console.log([...new Set([1, 1, 2, NaN, NaN])].length);",
        opcoes: ["2", "3", "4", "5"],
        certa: 1,
        porque: "Set usa SameValueZero, onde NaN é igual a NaN. Sobram 1, 2 e NaN."
      },
      {
        nivel: 5,
        p: "O que é impresso?",
        code: "function* g() {\n  yield 1;\n  yield 2;\n}\nconsole.log([...g()]);",
        opcoes: ["[1, 2]", "[]", "Erro", "[Function]"],
        certa: 0,
        porque: "O spread consome o iterador até ao fim, recolhendo cada yield."
      },
      {
        nivel: 5,
        p: "Procurar um valor num array de 100 mil elementos: includes ou Set.has?",
        opcoes: [
          "includes, porque arrays são otimizados",
          "Set.has, porque é O(1) em média e includes é O(n)",
          "É igual nos dois",
          "Set.has, mas só para números"
        ],
        certa: 1,
        porque: "includes percorre linearmente. Vale a pena construir o Set se procuras muitas vezes."
      },

      // ---------- Nível 6 ----------
      {
        nivel: 6,
        p: "Qual destes é a causa mais comum de fuga de memória no browser?",
        opcoes: [
          "Usar demasiadas variáveis const",
          "Listeners e timers que nunca são removidos e prendem nós do DOM",
          "Criar arrays grandes",
          "Usar JSON.parse"
        ],
        certa: 1,
        porque: "O coletor de lixo não liberta o que ainda é alcançável. removeEventListener e clearInterval na limpeza."
      },
      {
        nivel: 6,
        p: "Qual destas operações força um reflow síncrono?",
        opcoes: [
          "Mudar a cor de fundo",
          "Ler element.offsetHeight depois de alterar o estilo",
          "Adicionar uma classe sem efeito visual",
          "Chamar console.log"
        ],
        certa: 1,
        porque: "Ler geometria obriga o motor a recalcular o layout pendente. Agrupa leituras e escritas."
      },
      {
        nivel: 6,
        p: "Qual destes corre fora da thread principal?",
        opcoes: ["setTimeout", "Promise", "Web Worker", "requestAnimationFrame"],
        certa: 2,
        porque: "Só o Worker tem thread própria. Os outros voltam sempre à fila da thread principal."
      },
      {
        nivel: 6,
        p: "Redesenhar píxeis sem recalcular posições nem tamanhos. Como se chama?",
        opcoes: ["reflow", "repaint", "layout thrashing", "composição"],
        certa: 1,
        porque: "Repaint. É mais barato que reflow (layout), que recalcula a geometria da página."
      }
    ]
  },

  python: {
    nome: "Python",
    niveis: [
      "Tipos e operadores",
      "Controlo e funções",
      "Estruturas e mutabilidade",
      "Compreensões e geradores",
      "Objetos e classes",
      "Runtime e módulos"
    ],
    perguntas: [
      // ---------- Nível 0 ----------
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "print(type(5 / 2))",
        opcoes: ["<class 'int'>", "<class 'float'>", "<class 'number'>", "Erro"],
        certa: 1,
        porque: "Em Python 3, / é divisão real. // é que faz divisão inteira."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: 'print("3" * 3)',
        opcoes: ["9", "333", "Erro", "'3''3''3'"],
        certa: 1,
        porque: "str * int repete a string; não há conversão numérica."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "print(bool([]), bool([0]))",
        opcoes: ["False False", "False True", "True True", "Erro"],
        certa: 1,
        porque: "Lista vazia é falsy; lista com elementos é truthy, mesmo que o elemento seja 0."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: "print(7 // 2, -7 // 2)",
        opcoes: ["3 -3", "3 -4", "3.5 -3.5", "3 -3.5"],
        certa: 1,
        porque: "// arredonda para baixo (floor), não para zero. -3.5 desce para -4."
      },
      {
        nivel: 0,
        p: "O que é impresso?",
        code: 'print("5" + 5)',
        opcoes: ["55", "10", "TypeError", "'55'"],
        certa: 2,
        porque: "Python não converte str para int implicitamente no +."
      },
      {
        nivel: 0,
        p: "Python recusa \"5\" + 5 em vez de adivinhar o que querias. Como se chama esta propriedade?",
        opcoes: ["tipagem dinâmica", "tipagem forte", "tipagem estática", "duck typing"],
        certa: 1,
        porque: "Tipagem forte (strong typing): não há coerção silenciosa entre tipos incompatíveis. É dinâmica e forte ao mesmo tempo."
      },

      // ---------- Nível 1 ----------
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "def f(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(f(1)); print(f(2))",
        opcoes: ["[1] e [2]", "[1] e [1, 2]", "[1] e []", "Erro"],
        certa: 1,
        porque: "O valor por omissão mutável é criado uma vez, na definição da função, e sobrevive entre chamadas."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "def f():\n    pass\nprint(f())",
        opcoes: ["None", "0", "''", "Erro"],
        certa: 0,
        porque: "Função sem return devolve None."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "a = [1]\nb = [1]\nprint(a == b, a is b)",
        opcoes: ["True True", "True False", "False True", "False False"],
        certa: 1,
        porque: "== compara conteúdo; is compara identidade (mesmo objeto em memória)."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "for i in range(3):\n    if i == 5:\n        break\nelse:\n    print('fim')",
        opcoes: ["fim", "nada", "Erro de sintaxe", "0 1 2 fim"],
        certa: 0,
        porque: "O else de um for corre quando o ciclo termina sem break."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "print(list(range(1, 5, 2)))",
        opcoes: ["[1, 2, 3, 4]", "[1, 3]", "[1, 3, 5]", "[1, 5]"],
        certa: 1,
        porque: "range(início, fim, passo): o fim é exclusivo, logo pára antes do 5."
      },
      {
        nivel: 1,
        p: "O que é impresso?",
        code: "def f(*args):\n    return len(args)\nprint(f(1, 2, 3))",
        opcoes: ["1", "3", "TypeError", "None"],
        certa: 1,
        porque: "*args recolhe os argumentos posicionais num tuplo."
      },

      // ---------- Nível 2 ----------
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",
        opcoes: ["3", "4", "Erro", "0"],
        certa: 1,
        porque: "b e a apontam para a mesma lista; a atribuição não copia."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "x = (1)\ny = (1,)\nprint(type(x) == type(y))",
        opcoes: ["True", "False", "Erro", "None"],
        certa: 1,
        porque: "É a vírgula que faz o tuplo, não os parênteses. x é int."
      },
      {
        nivel: 2,
        p: "Como se chama a estrutura {1, 2, 3}?",
        opcoes: ["dict", "set", "tuple", "frozenset"],
        certa: 1,
        porque: "Chavetas sem pares chave:valor criam um set. {} vazio é dict."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: "a = [[1]]\nb = a[:]\nb[0].append(2)\nprint(a)",
        opcoes: ["[[1]]", "[[1, 2]]", "[[1], [2]]", "Erro"],
        certa: 1,
        porque: "a[:] é cópia superficial: a lista de fora é nova, mas a de dentro é partilhada. Usa copy.deepcopy."
      },
      {
        nivel: 2,
        p: "O que acontece?",
        code: 's = "abc"\ns[0] = "z"\nprint(s)',
        opcoes: ["zbc", "abc", "TypeError", "IndexError"],
        certa: 2,
        porque: "Strings são imutáveis. Para alterar constrói-se uma nova: \"z\" + s[1:]."
      },
      {
        nivel: 2,
        p: "O que é impresso?",
        code: 'd = {"b": 1}\nd["a"] = 2\nprint(list(d))',
        opcoes: ["['a', 'b']", "['b', 'a']", "ordem aleatória", "Erro"],
        certa: 1,
        porque: "Desde o Python 3.7 o dict preserva a ordem de inserção, não ordena as chaves."
      },

      // ---------- Nível 3 ----------
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "print([i for i in range(3)])",
        opcoes: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "range(0, 3)"],
        certa: 1,
        porque: "range(n) vai de 0 a n-1."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "g = (i for i in range(3))\nprint(len(list(g)), len(list(g)))",
        opcoes: ["3 3", "3 0", "0 0", "Erro"],
        certa: 1,
        porque: "Um gerador é um iterador de uso único: depois de esgotado não recomeça."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: 'print(list(zip([1, 2, 3], "ab")))',
        opcoes: [
          "[(1, 'a'), (2, 'b')]",
          "[(1, 'a'), (2, 'b'), (3, None)]",
          "[(1, 2, 3), ('a', 'b')]",
          "Erro"
        ],
        certa: 0,
        porque: "zip pára no mais curto. Para preencher usa itertools.zip_longest."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: 'for i, c in enumerate("ab", 1):\n    print(i, c)',
        opcoes: ["0 a / 1 b", "1 a / 2 b", "1 b / 2 a", "Erro"],
        certa: 1,
        porque: "O segundo argumento de enumerate é o índice inicial, não um passo."
      },
      {
        nivel: 3,
        p: "O que é impresso?",
        code: "print({c: i for i, c in enumerate('aba')})",
        opcoes: ["{'a': 0, 'b': 1}", "{'a': 2, 'b': 1}", "{'a': 0, 'b': 1, 'a': 2}", "Erro"],
        certa: 1,
        porque: "Numa compreensão de dicionário, a chave repetida é sobreposta pelo último valor."
      },
      {
        nivel: 3,
        p: "Um objeto que sabe devolver o próximo elemento e esgota-se depois de percorrido. Como se chama?",
        opcoes: ["iterável", "iterador", "sequência", "coleção"],
        certa: 1,
        porque: "Iterador (iterator): implementa __next__. Um iterável só sabe produzir iteradores, via __iter__."
      },

      // ---------- Nível 4 ----------
      {
        nivel: 4,
        p: "O que é impresso?",
        code: "class C:\n    l = []\na = C(); b = C()\na.l.append(1)\nprint(b.l)",
        opcoes: ["[]", "[1]", "AttributeError", "None"],
        certa: 1,
        porque: "l é atributo de classe, partilhado por todas as instâncias. Atributos por instância criam-se no __init__."
      },
      {
        nivel: 4,
        p: "Qual a diferença entre __str__ e __repr__?",
        opcoes: [
          "Nenhuma, são sinónimos",
          "__str__ é para o utilizador; __repr__ é sem ambiguidade, para quem depura",
          "__repr__ só funciona em classes internas",
          "__str__ devolve bytes"
        ],
        certa: 1,
        porque: "print usa __str__; a consola e repr() usam __repr__. Sem __str__, cai no __repr__."
      },
      {
        nivel: 4,
        p: "O que é impresso?",
        code: "class C:\n    def __init__(self):\n        self.n = 1\n    @property\n    def dobro(self):\n        return self.n * 2\nprint(C().dobro)",
        opcoes: ["2", "<bound method>", "TypeError", "1"],
        certa: 0,
        porque: "@property expõe o método como atributo: acede-se sem parênteses."
      },
      {
        nivel: 4,
        p: "O que é impresso?",
        code: "class A:\n    def f(self):\n        return 'A'\nclass B(A):\n    def f(self):\n        return 'B' + super().f()\nprint(B().f())",
        opcoes: ["B", "BA", "AB", "Erro"],
        certa: 1,
        porque: "super() sobe na ordem de resolução de métodos (MRO) e chama a implementação de A."
      },
      {
        nivel: 4,
        p: "Numa definição de método, o que é o self?",
        opcoes: [
          "Uma palavra reservada da linguagem",
          "O primeiro parâmetro, que recebe a instância; o nome é convenção",
          "Uma referência à classe, não à instância",
          "Um atributo criado automaticamente"
        ],
        certa: 1,
        porque: "self não é palavra reservada: podias chamar-lhe outra coisa. Métodos de classe recebem cls."
      },

      // ---------- Nível 5 ----------
      {
        nivel: 5,
        p: "Se importares o mesmo módulo em três ficheiros, quantas vezes corre o código do módulo?",
        opcoes: ["Três", "Uma", "Depende do interpretador", "Nenhuma até ser usado"],
        certa: 1,
        porque: "O módulo é executado à primeira importação e guardado em sys.modules; as seguintes reutilizam-no."
      },
      {
        nivel: 5,
        p: "Para que serve if __name__ == \"__main__\":?",
        opcoes: [
          "Declarar a função principal, obrigatoriamente",
          "Correr código só quando o ficheiro é executado diretamente, não quando é importado",
          "Acelerar o arranque do programa",
          "Definir o ponto de entrada para o interpretador"
        ],
        certa: 1,
        porque: "__name__ vale \"__main__\" no ficheiro executado e o nome do módulo quando importado."
      },
      {
        nivel: 5,
        p: "O que impede o GIL em CPython?",
        opcoes: [
          "Usar mais do que um processo",
          "Dois threads executarem bytecode Python ao mesmo tempo",
          "Operações de entrada/saída em paralelo",
          "Usar bibliotecas em C"
        ],
        certa: 1,
        porque: "O GIL serializa a execução de bytecode. Para CPU usa multiprocessing; para I/O os threads continuam a valer a pena."
      },
      {
        nivel: 5,
        p: "Como se chama o mecanismo principal que liberta memória em CPython quando ninguém mais aponta para um objeto?",
        opcoes: [
          "coletor geracional",
          "contagem de referências",
          "compactação de heap",
          "libertação manual"
        ],
        certa: 1,
        porque: "Contagem de referências (reference counting) liberta de imediato; há um coletor geracional só para ciclos."
      }
    ]
  },

  sql: {
    nome: "SQL",
    niveis: [
      "SELECT, filtros e NULL",
      "Joins e agregação",
      "Subconsultas, CTE e janelas",
      "Desempenho e transações"
    ],
    perguntas: [
      // ---------- Nível 0 ----------
      {
        nivel: 0,
        p: "Qual é o resultado de NULL = NULL?",
        opcoes: ["TRUE", "UNKNOWN", "FALSE", "Erro"],
        certa: 1,
        porque: "NULL é desconhecido; compara-se com IS NULL, não com =."
      },
      {
        nivel: 0,
        p: "O que devolve COUNT(coluna) numa coluna com NULLs?",
        opcoes: [
          "Total de linhas",
          "Total de linhas com valor não nulo",
          "NULL",
          "Erro"
        ],
        certa: 1,
        porque: "COUNT(col) ignora NULL. COUNT(*) é que conta todas as linhas."
      },
      {
        nivel: 0,
        p: "O que faz DELETE sem WHERE?",
        opcoes: [
          "Nada, dá erro",
          "Apaga todas as linhas da tabela",
          "Apaga a primeira linha",
          "Apaga a tabela"
        ],
        certa: 1,
        porque: "Apaga tudo. DROP TABLE é que remove a estrutura."
      },
      {
        nivel: 0,
        p: "Qual é a ordem lógica de execução?",
        opcoes: [
          "SELECT → FROM → WHERE",
          "FROM → WHERE → GROUP BY → SELECT → ORDER BY",
          "WHERE → FROM → SELECT",
          "FROM → SELECT → WHERE"
        ],
        certa: 1,
        porque: "Por isso não podes usar um alias definido no SELECT dentro do WHERE."
      },
      {
        nivel: 0,
        p: "Quantas linhas devolve SELECT DISTINCT cidade numa tabela com 100 clientes de 5 cidades?",
        opcoes: ["100", "5", "1", "Depende do índice"],
        certa: 1,
        porque: "DISTINCT elimina duplicados do conjunto de colunas selecionado."
      },
      {
        nivel: 0,
        p: "Numa coluna com NULL, o que devolve WHERE preco <> 10?",
        opcoes: [
          "Todas as linhas com preço diferente de 10, incluindo os NULL",
          "Todas as linhas com preço diferente de 10, excluindo os NULL",
          "Erro",
          "Só as linhas com NULL"
        ],
        certa: 1,
        porque: "NULL <> 10 dá UNKNOWN, e o WHERE só deixa passar TRUE. Precisas de OR preco IS NULL."
      },

      // ---------- Nível 1 ----------
      {
        nivel: 1,
        p: "Quantas linhas devolve um INNER JOIN sem correspondências?",
        opcoes: ["Todas as da esquerda", "Zero", "Todas as da direita", "Erro"],
        certa: 1,
        porque: "INNER só devolve pares que casam nos dois lados."
      },
      {
        nivel: 1,
        p: "Qual cláusula filtra depois do GROUP BY?",
        opcoes: ["WHERE", "HAVING", "FILTER", "QUALIFY"],
        certa: 1,
        porque: "WHERE filtra linhas antes de agrupar; HAVING filtra grupos já agregados."
      },
      {
        nivel: 1,
        p: "Um LEFT JOIN entre 10 clientes e a tabela de encomendas, onde 3 clientes nunca encomendaram, devolve o quê para esses 3?",
        opcoes: [
          "Nada, são excluídos",
          "Uma linha por cliente, com as colunas de encomendas a NULL",
          "Uma linha por cliente, com as colunas de encomendas a 0",
          "Erro"
        ],
        certa: 1,
        porque: "O LEFT JOIN preserva a tabela da esquerda e preenche o lado direito com NULL."
      },
      {
        nivel: 1,
        p: "Porque é que SELECT cidade, nome FROM clientes GROUP BY cidade falha na maioria dos motores?",
        opcoes: [
          "GROUP BY tem de vir antes do SELECT",
          "nome não está agregado nem no GROUP BY, logo é ambíguo dentro do grupo",
          "Falta o ORDER BY",
          "Não se pode agrupar por texto"
        ],
        certa: 1,
        porque: "Cada grupo tem vários nomes possíveis. Ou agrupas também por nome, ou aplicas MIN/MAX/etc."
      },
      {
        nivel: 1,
        p: "O que devolve SUM(preco) se metade das linhas tiver preco NULL?",
        opcoes: [
          "NULL",
          "A soma apenas das linhas não nulas",
          "0",
          "Erro"
        ],
        certa: 1,
        porque: "As funções de agregação ignoram NULL. Só devolve NULL se não houver nenhuma linha não nula."
      },

      // ---------- Nível 2 ----------
      {
        nivel: 2,
        p: "Como se chama o bloco WITH recentes AS (...) SELECT ... FROM recentes?",
        opcoes: [
          "vista materializada",
          "expressão de tabela comum (CTE)",
          "subconsulta correlacionada",
          "tabela temporária"
        ],
        certa: 1,
        porque: "CTE (common table expression). Existe só durante a consulta e torna-a legível de cima para baixo."
      },
      {
        nivel: 2,
        p: "Em três linhas com o mesmo valor ordenado, o que devolvem ROW_NUMBER e RANK?",
        opcoes: [
          "1 2 3 nos dois casos",
          "ROW_NUMBER dá 1 2 3; RANK dá 1 1 1",
          "ROW_NUMBER dá 1 1 1; RANK dá 1 2 3",
          "Ambos dão 1 1 1"
        ],
        certa: 1,
        porque: "ROW_NUMBER numera sempre em sequência. RANK repete o valor nos empates e salta os seguintes."
      },
      {
        nivel: 2,
        p: "Qual a diferença entre UNION e UNION ALL?",
        opcoes: [
          "Nenhuma, UNION ALL é mais antigo",
          "UNION remove duplicados (e por isso ordena ou faz hash); UNION ALL devolve tudo",
          "UNION ALL só aceita duas tabelas",
          "UNION exige a mesma tabela nos dois lados"
        ],
        certa: 1,
        porque: "UNION ALL é mais barato. Usa UNION só quando precisas mesmo de eliminar duplicados."
      },
      {
        nivel: 2,
        p: "O que devolve WHERE id NOT IN (SELECT cliente_id FROM encomendas) se essa subconsulta tiver algum NULL?",
        opcoes: [
          "As linhas esperadas",
          "Zero linhas",
          "Todas as linhas",
          "Erro"
        ],
        certa: 1,
        porque: "id <> NULL dá UNKNOWN, logo nenhuma linha passa. Usa NOT EXISTS ou filtra os NULL."
      },
      {
        nivel: 2,
        p: "Uma subconsulta que referencia uma coluna da consulta exterior chama-se?",
        opcoes: [
          "subconsulta escalar",
          "subconsulta correlacionada",
          "consulta recursiva",
          "junção implícita"
        ],
        certa: 1,
        porque: "Correlacionada: em teoria corre uma vez por linha exterior, embora o otimizador possa reescrevê-la."
      },

      // ---------- Nível 3 ----------
      {
        nivel: 3,
        p: "Porque é que WHERE YEAR(data) = 2024 costuma ignorar o índice em data?",
        opcoes: [
          "Porque YEAR é uma função lenta",
          "Porque a função aplicada à coluna impede o motor de usar o índice ordenado",
          "Porque datas não podem ser indexadas",
          "Porque falta um ORDER BY"
        ],
        certa: 1,
        porque: "Predicado não-sargable. Reescreve como intervalo: data >= '2024-01-01' AND data < '2025-01-01'."
      },
      {
        nivel: 3,
        p: "Numa tabela com um milhão de linhas, o que ajuda mais uma consulta com WHERE email = ?",
        opcoes: [
          "Um índice na coluna email",
          "Mais memória no servidor",
          "Trocar SELECT * por SELECT id",
          "Adicionar um ORDER BY"
        ],
        certa: 0,
        porque: "Sem índice o motor faz varrimento completo. O índice transforma a procura em logarítmica."
      },
      {
        nivel: 3,
        p: "O que acontece às alterações depois de BEGIN; UPDATE ...; ROLLBACK;?",
        opcoes: [
          "Ficam gravadas",
          "São desfeitas como se nunca tivessem existido",
          "Ficam pendentes até ao próximo COMMIT",
          "Erro de sintaxe"
        ],
        certa: 1,
        porque: "Atomicidade: a transação é tudo ou nada. Sem COMMIT explícito, o ROLLBACK reverte tudo."
      },
      {
        nivel: 3,
        p: "Qual é o principal custo de SELECT * numa aplicação?",
        opcoes: [
          "Nenhum, o motor otimiza",
          "Lê e transporta colunas que não usas e pode inutilizar um índice de cobertura",
          "Bloqueia a tabela",
          "Impede o uso de WHERE"
        ],
        certa: 1,
        porque: "Além do I/O extra, o esquema pode mudar por baixo da aplicação sem aviso."
      },
      {
        nivel: 3,
        p: "Como se chama o que EXPLAIN mostra sobre uma consulta?",
        opcoes: [
          "esquema da tabela",
          "plano de execução",
          "registo de transações",
          "estatísticas do índice"
        ],
        certa: 1,
        porque: "Plano de execução (execution plan): que índices usa, que junções faz e por que ordem."
      }
    ]
  }
};

// ponytail: validação mínima em vez de testes; falha alto se um quiz estiver mal escrito
for (const [id, q] of Object.entries(QUIZZES)) {
  q.perguntas.forEach((p, i) => {
    console.assert(p.opcoes.length >= 2, `${id}[${i}]: poucas opções`);
    console.assert(p.certa >= 0 && p.certa < p.opcoes.length, `${id}[${i}]: índice 'certa' fora de alcance`);
    console.assert(p.nivel >= 0 && p.nivel < q.niveis.length, `${id}[${i}]: nível ${p.nivel} não existe`);
  });
}
