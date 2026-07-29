// Para adicionar uma linguagem: acrescenta uma entrada aqui. Mais nada.
const QUIZZES = {
  javascript: {
    nome: "JavaScript",
    perguntas: [
      {
        p: "O que é impresso?",
        code: 'let a = "5";\nconsole.log(a * 2);\nconsole.log(a + 2);',
        opcoes: ["10 e 52", "10 e 7", "52 e 52", "NaN e 52"],
        certa: 0,
        porque: "* força conversão numérica; + com string concatena."
      },
      {
        p: "Qual é o valor de typeof null?",
        opcoes: ['"null"', '"object"', '"undefined"', '"boolean"'],
        certa: 1,
        porque: "Bug histórico do JS mantido por retrocompatibilidade."
      },
      {
        p: "O que é impresso?",
        code: 'const n = [1, 2, 3];\nn.push(4);\nconsole.log(n.length);',
        opcoes: ["3", "4", "Erro: n é const", "undefined"],
        certa: 1,
        porque: "const impede reatribuir a variável, não mutar o objeto."
      },
      {
        p: "O que é impresso?",
        code: 'console.log(0.1 + 0.2 === 0.3);',
        opcoes: ["true", "false", "NaN", "Erro"],
        certa: 1,
        porque: "Vírgula flutuante IEEE-754: dá 0.30000000000000004."
      },
      {
        p: "O que é impresso?",
        code: 'console.log([1, 2, 3] + [4, 5]);',
        opcoes: ["[1,2,3,4,5]", '"1,2,34,5"', "15", "Erro"],
        certa: 1,
        porque: "+ converte ambos os arrays em string via join(',')."
      },
      {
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
        p: "O que é impresso?",
        code: 'function f() { return\n  42;\n}\nconsole.log(f());',
        opcoes: ["42", "undefined", "Erro de sintaxe", "null"],
        certa: 1,
        porque: "Inserção automática de ponto e vírgula fecha o return."
      },
      {
        p: "O que é impresso?",
        code: 'console.log(typeof NaN);',
        opcoes: ['"NaN"', '"number"', '"undefined"', '"object"'],
        certa: 1,
        porque: "NaN é um valor do tipo number que representa não-número."
      },
      {
        p: "O que é impresso?",
        code: 'setTimeout(() => console.log("A"), 0);\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");',
        opcoes: ["A B C", "C B A", "C A B", "B C A"],
        certa: 1,
        porque: "Síncrono primeiro, depois microtarefas (promessas), depois timers."
      },
      {
        p: "O que faz Array.prototype.map?",
        opcoes: [
          "Altera o array original",
          "Devolve um array novo com o resultado da função",
          "Filtra elementos falsos",
          "Reduz o array a um valor"
        ],
        certa: 1,
        porque: "map não muta: devolve sempre um array novo do mesmo tamanho."
      }
    ]
  },

  python: {
    nome: "Python",
    perguntas: [
      {
        p: "O que é impresso?",
        code: 'a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))',
        opcoes: ["3", "4", "Erro", "0"],
        certa: 1,
        porque: "b e a apontam para a mesma lista; não houve cópia."
      },
      {
        p: "O que é impresso?",
        code: 'print(type(5 / 2))',
        opcoes: ["<class 'int'>", "<class 'float'>", "<class 'number'>", "Erro"],
        certa: 1,
        porque: "Em Python 3, / é divisão real. // é que dá inteiro."
      },
      {
        p: "O que é impresso?",
        code: 'def f(x, lst=[]):\n    lst.append(x)\n    return lst\nprint(f(1)); print(f(2))',
        opcoes: ["[1] e [2]", "[1] e [1, 2]", "[1] e []", "Erro"],
        certa: 1,
        porque: "O default mutável é criado uma vez, na definição da função."
      },
      {
        p: "O que é impresso?",
        code: 'print("3" * 3)',
        opcoes: ["9", "333", "Erro", "'3''3''3'"],
        certa: 1,
        porque: "str * int repete a string; não há conversão numérica."
      },
      {
        p: "O que é impresso?",
        code: 'print(bool([]), bool([0]))',
        opcoes: ["False False", "False True", "True True", "Erro"],
        certa: 1,
        porque: "Lista vazia é falsy; lista com elementos é truthy, mesmo com 0."
      },
      {
        p: "Como se chama a estrutura {1, 2, 3}?",
        opcoes: ["dict", "set", "tuple", "frozenset"],
        certa: 1,
        porque: "Chavetas sem pares chave:valor criam um set. {} vazio é dict."
      },
      {
        p: "O que é impresso?",
        code: 'x = (1)\ny = (1,)\nprint(type(x) == type(y))',
        opcoes: ["True", "False", "Erro", "None"],
        certa: 1,
        porque: "É a vírgula que faz o tuplo, não os parênteses. x é int."
      },
      {
        p: "O que é impresso?",
        code: 'print([i for i in range(3)])',
        opcoes: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "range(0, 3)"],
        certa: 1,
        porque: "range(n) vai de 0 a n-1."
      }
    ]
  },

  sql: {
    nome: "SQL",
    perguntas: [
      {
        p: "Quantas linhas devolve um INNER JOIN sem correspondências?",
        opcoes: ["Todas as da esquerda", "Zero", "Todas as da direita", "Erro"],
        certa: 1,
        porque: "INNER só devolve pares que casam nos dois lados."
      },
      {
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
        p: "Qual é o resultado de NULL = NULL?",
        opcoes: ["TRUE", "UNKNOWN", "FALSE", "Erro"],
        certa: 1,
        porque: "NULL é desconhecido; compara-se com IS NULL, não com =."
      },
      {
        p: "Qual cláusula filtra depois do GROUP BY?",
        opcoes: ["WHERE", "HAVING", "FILTER", "QUALIFY"],
        certa: 1,
        porque: "WHERE filtra linhas antes de agrupar; HAVING filtra grupos."
      },
      {
        p: "Qual é a ordem lógica de execução?",
        opcoes: [
          "SELECT → FROM → WHERE",
          "FROM → WHERE → GROUP BY → SELECT → ORDER BY",
          "WHERE → FROM → SELECT",
          "FROM → SELECT → WHERE"
        ],
        certa: 1,
        porque: "Por isso não podes usar um alias do SELECT dentro do WHERE."
      },
      {
        p: "O que faz DELETE sem WHERE?",
        opcoes: [
          "Nada, dá erro",
          "Apaga todas as linhas da tabela",
          "Apaga a primeira linha",
          "Apaga a tabela"
        ],
        certa: 1,
        porque: "Apaga tudo. DROP TABLE é que remove a estrutura."
      }
    ]
  }
};

// ponytail: validação mínima em vez de testes; falha alto se um quiz estiver mal escrito
for (const [id, q] of Object.entries(QUIZZES)) {
  q.perguntas.forEach((p, i) => {
    console.assert(p.opcoes.length >= 2, `${id}[${i}]: poucas opções`);
    console.assert(p.certa >= 0 && p.certa < p.opcoes.length, `${id}[${i}]: índice 'certa' fora de alcance`);
  });
}
