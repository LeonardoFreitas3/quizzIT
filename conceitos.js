// Referência para consulta e impressão. Um array por linguagem, indexado pelo nível
// (mesmos índices que QUIZZES[x].niveis, em questions.js).
// { t: termo em PT, en: termo em inglês, d: definição numa frase, ex: exemplo (opcional) }
const CONCEITOS = {
  javascript: [
    // ---------- 0. Fundamentos ----------
    [
      { t: "tipagem dinâmica", en: "dynamic typing", d: "O tipo pertence ao valor, não à variável, e só se conhece em tempo de execução.", ex: 'let x = 5;\nx = "agora sou texto";' },
      { t: "valor primitivo", en: "primitive value", d: "Valor imutável e sem identidade própria: string, number, bigint, boolean, undefined, symbol, null.", ex: 'typeof "a"     // "string"\ntypeof 1n      // "bigint"' },
      { t: "declaração vs. inicialização vs. atribuição", en: "declaration / initialization / assignment", d: "Declarar cria o nome; inicializar dá-lhe o primeiro valor; atribuir substitui um valor já existente.", ex: "let a;       // declaração\nlet b = 1;   // declaração + inicialização\nb = 2;       // atribuição" },
      { t: "âmbito de bloco", en: "block scope", d: "let e const só existem entre as chavetas onde foram declarados; var ignora isso e usa âmbito de função.", ex: "{ let a = 1; }\nconsole.log(a); // ReferenceError" },
      { t: "undefined vs. null", en: "undefined vs. null", d: "undefined é ausência não intencional (nunca lhe deram valor); null é ausência deliberada, escrita por ti.", ex: "let a;          // undefined\nlet b = null;   // null" },
      { t: "conversão explícita", en: "explicit conversion", d: "Pedir a mudança de tipo por escrito, em vez de a deixar acontecer sozinha.", ex: 'Number("5")   // 5\nString(5)     // "5"\nBoolean(0)    // false' },
      { t: "NaN", en: "not a number", d: "Valor do tipo number que representa um resultado numérico impossível; não é igual a si próprio.", ex: 'NaN === NaN      // false\nNumber.isNaN(NaN) // true' },
      { t: "vírgula flutuante IEEE-754", en: "floating point", d: "Todos os números JS são doubles binários, por isso frações decimais como 0.1 não têm representação exata.", ex: "0.1 + 0.2            // 0.30000000000000004\n(0.1 + 0.2).toFixed(2) // \"0.30\"" },
      { t: "expressão vs. instrução", en: "expression vs. statement", d: "Uma expressão produz um valor; uma instrução executa uma ação e não pode ser usada onde se espera um valor.", ex: "a > 1 ? 1 : 2;   // expressão\nif (a > 1) {}    // instrução" },
      { t: "template literal", en: "template literal", d: "String delimitada por crases que aceita interpolação e quebras de linha reais.", ex: "const n = 3;\n`tenho ${n} itens`" }
    ],
    // ---------- 1. Controlo e funções ----------
    [
      { t: "truthy / falsy", en: "truthy / falsy", d: "Valor que, num contexto booleano, conta como verdadeiro ou falso. Os falsy são: false, 0, -0, 0n, \"\", null, undefined, NaN.", ex: 'if ("") {}   // não entra\nif ([]) {}   // entra: array vazio é truthy' },
      { t: "declaração de função vs. expressão de função", en: "function declaration vs. function expression", d: "A declaração é içada inteira e pode ser chamada antes; a expressão só existe depois de a linha correr.", ex: "f();                      // ok\nfunction f() {}\ng();                      // TypeError\nvar g = function () {};" },
      { t: "função seta", en: "arrow function", d: "Sintaxe curta de função que não tem this, arguments nem prototype próprios.", ex: "const dobro = n => n * 2;" },
      { t: "parâmetro vs. argumento", en: "parameter vs. argument", d: "Parâmetro é o nome na declaração; argumento é o valor concreto passado na chamada.", ex: "function f(a) {}  // a é parâmetro\nf(10);            // 10 é argumento" },
      { t: "valor por omissão", en: "default parameter", d: "Valor usado quando o argumento é undefined — e só quando é undefined.", ex: "function f(a = 1) { return a; }\nf(null);   // null, não 1" },
      { t: "parâmetro rest", en: "rest parameter", d: "Recolhe os restantes argumentos num array verdadeiro.", ex: "function soma(...n) {\n  return n.reduce((a, b) => a + b, 0);\n}" },
      { t: "valor de retorno", en: "return value", d: "O que a função devolve ao chamador; sem return explícito é undefined.", ex: "function f() {}\nf();   // undefined" },
      { t: "inserção automática de ponto e vírgula", en: "automatic semicolon insertion (ASI)", d: "O motor fecha instruções sozinho ao fim da linha, o que parte um return cujo valor está na linha seguinte.", ex: "return\n  42;   // devolve undefined" },
      { t: "avaliação em curto-circuito", en: "short-circuit evaluation", d: "&& e || param assim que o resultado está decidido e devolvem o operando, não um booleano.", ex: 'null || "omissão"   // "omissão"\n0 && f()            // 0, f nunca corre' },
      { t: "coalescência nula", en: "nullish coalescing", d: "?? só recorre à direita se a esquerda for null ou undefined; ao contrário de ||, aceita 0 e \"\".", ex: '0 || 5    // 5\n0 ?? 5    // 0' },
      { t: "recursão", en: "recursion", d: "Função que se chama a si própria; precisa sempre de um caso de paragem.", ex: "const fat = n => (n <= 1 ? 1 : n * fat(n - 1));" }
    ],
    // ---------- 2. Valores e referências ----------
    [
      { t: "tipo primitivo vs. tipo de referência", en: "primitive vs. reference type", d: "Primitivos guardam o valor na variável; objetos, arrays e funções guardam uma referência para memória partilhada.", ex: "let a = 1, b = a; b = 2;     // a continua 1\nlet o = {}, p = o; p.x = 1;  // o.x é 1" },
      { t: "aliasing", en: "aliasing", d: "Dois ou mais nomes a apontar para o mesmo objeto: mutar por um é visível por todos.", ex: "const a = [1];\nconst b = a;\nb.push(2);   // a.length é 2" },
      { t: "mutabilidade", en: "mutability", d: "Capacidade de alterar um valor no sítio, sem criar um novo. Objetos e arrays são mutáveis; strings e números não.", ex: 'const s = "abc";\ns[0] = "z";   // ignorado, string é imutável' },
      { t: "cópia superficial vs. profunda", en: "shallow vs. deep copy", d: "A superficial duplica só o primeiro nível e partilha o resto; a profunda duplica a estrutura inteira.", ex: "const b = { ...a };              // superficial\nconst c = structuredClone(a);    // profunda" },
      { t: "passagem por partilha", en: "call by sharing", d: "JS passa sempre uma cópia da referência: podes mutar o objeto recebido, mas reatribuir o parâmetro não afeta o chamador.", ex: "function f(o) { o.x = 1; o = {}; }\nconst a = {}; f(a);   // a.x é 1" },
      { t: "desestruturação", en: "destructuring", d: "Extrair propriedades ou elementos para variáveis numa só instrução.", ex: "const { nome, idade = 0 } = pessoa;\nconst [primeiro, ...resto] = lista;" },
      { t: "função de ordem superior", en: "higher-order function", d: "Função que recebe outra função como argumento ou devolve uma função.", ex: "const aplicar = (f, v) => f(v);" },
      { t: "callback", en: "callback", d: "Função passada a outra para ser chamada mais tarde, por essa outra.", ex: "[1, 2].forEach(n => console.log(n));" },
      { t: "métodos que mutam vs. que devolvem novo", en: "mutating vs. non-mutating methods", d: "push, pop, splice, sort e reverse alteram o array original; map, filter, slice e concat devolvem um array novo.", ex: "a.sort();          // muta a\n[...a].sort();     // não muta" },
      { t: "propriedade computada", en: "computed property", d: "Nome de propriedade calculado em execução, entre parênteses retos.", ex: 'const k = "id";\nconst o = { [k]: 1 };   // { id: 1 }' }
    ],
    // ---------- 3. Coerção, âmbito e closures ----------
    [
      { t: "coerção implícita", en: "implicit coercion", d: "Conversão de tipo feita pelo motor sem pedires, para poder aplicar um operador.", ex: '"7" - 2   // 5\n"7" + 2   // "72"' },
      { t: "ToPrimitive", en: "ToPrimitive", d: "Algoritmo que converte um objeto em primitivo chamando valueOf e toString; explica [1,2] + [3] dar \"1,23\".", ex: "[1, 2] + [3]   // \"1,23\"\n({}) + []      // \"[object Object]\"" },
      { t: "igualdade solta vs. estrita", en: "loose vs. strict equality", d: "== converte os operandos antes de comparar; === exige o mesmo tipo. Usa sempre ===, salvo x == null.", ex: '"" == 0     // true\n"" === 0    // false' },
      { t: "âmbito léxico", en: "lexical scope", d: "O que uma função consegue ver é decidido pelo sítio onde foi escrita, não por onde é chamada.", ex: "let a = 1;\nfunction f() { return a; }   // vê sempre este a" },
      { t: "hoisting", en: "hoisting", d: "As declarações são registadas antes de o corpo correr: funções ficam usáveis, var fica undefined, let e const ficam inacessíveis.", ex: "console.log(x);  // undefined\nvar x = 1;" },
      { t: "zona morta temporal", en: "temporal dead zone (TDZ)", d: "Intervalo entre o início do bloco e a linha da declaração, onde um let ou const já existe mas lê dá ReferenceError.", ex: "console.log(y);  // ReferenceError\nlet y = 1;" },
      { t: "closure", en: "closure", d: "Função que continua a ter acesso às variáveis do âmbito onde nasceu, mesmo depois de esse âmbito terminar.", ex: "function contador() {\n  let n = 0;\n  return () => ++n;\n}" },
      { t: "this", en: "this", d: "Referência decidida na chamada: o objeto antes do ponto, o novo objeto com new, ou undefined em modo estrito. Arrows herdam o do exterior.", ex: "const o = { n: 1, f() { return this.n; } };\nconst g = o.f;\ng();   // this perdido" },
      { t: "call, apply, bind", en: "call / apply / bind", d: "Definem o this à força: call e apply chamam já, bind devolve uma função presa.", ex: "f.call(o, 1);\nf.apply(o, [1]);\nconst preso = f.bind(o);" },
      { t: "cadeia de protótipos", en: "prototype chain", d: "Se uma propriedade não existe no objeto, o motor procura no protótipo, e no protótipo deste, até null.", ex: 'const o = {};\no.toString   // veio de Object.prototype' },
      { t: "modo estrito", en: "strict mode", d: "Torna erros silenciosos em exceções e faz this valer undefined em funções soltas. Módulos e classes já correm assim.", ex: '"use strict";\nundeclarada = 1;   // ReferenceError' }
    ],
    // ---------- 4. Assincronia ----------
    [
      { t: "ciclo de eventos", en: "event loop", d: "Ciclo que, com a pilha vazia, esvazia as microtarefas e só depois pega numa macrotarefa.", ex: "// síncrono → microtarefas → render → macrotarefa" },
      { t: "pilha de chamadas", en: "call stack", d: "Estrutura que guarda as funções em execução; enquanto não esvaziar, nada assíncrono corre.", ex: "while (true) {}   // bloqueia tudo" },
      { t: "macrotarefa", en: "macrotask", d: "Unidade agendada por setTimeout, setInterval, I/O ou eventos; só corre uma por volta do ciclo.", ex: "setTimeout(f, 0);   // não é imediato" },
      { t: "microtarefa", en: "microtask", d: "Continuação de promessa ou queueMicrotask; a fila é esvaziada por inteiro antes da macrotarefa seguinte.", ex: 'Promise.resolve().then(() => console.log("antes do timer"));' },
      { t: "promessa", en: "promise", d: "Objeto que representa um valor futuro, em três estados: pendente, cumprida ou rejeitada. Transita uma só vez.", ex: "new Promise((ok, falha) => ok(1));" },
      { t: "async / await", en: "async / await", d: "Açúcar sintático sobre promessas: async devolve sempre uma promessa, await suspende a função até resolver.", ex: "async function f() {\n  const r = await fetch(url);\n  return r.json();\n}" },
      { t: "combinadores de promessas", en: "promise combinators", d: "all rejeita à primeira falha; allSettled espera por todas; race devolve a primeira a resolver-se; any a primeira a cumprir.", ex: "await Promise.allSettled([a, b]);" },
      { t: "rejeição não tratada", en: "unhandled rejection", d: "Promessa rejeitada sem .catch nem await dentro de try; try/catch síncrono não a apanha.", ex: 'try { Promise.reject("x"); } catch {}   // não apanha' },
      { t: "cancelamento", en: "cancellation", d: "Promessas não se cancelam; abortam-se as operações que as produzem, com AbortController.", ex: "const c = new AbortController();\nfetch(url, { signal: c.signal });\nc.abort();" },
      { t: "await em ciclo vs. em paralelo", en: "sequential vs. parallel await", d: "Um await dentro de um for corre em série; para paralelizar, cria todas as promessas primeiro.", ex: "await Promise.all(ids.map(carregar));" }
    ],
    // ---------- 5. Dados e padrões ----------
    [
      { t: "map, filter, reduce", en: "map / filter / reduce", d: "Transformar cada elemento, escolher um subconjunto, ou colapsar tudo num único valor. Nenhum muta o original.", ex: "const total = itens\n  .filter(i => i.ativo)\n  .reduce((s, i) => s + i.preco, 0);" },
      { t: "comparador de ordenação", en: "sort comparator", d: "Sem comparador, sort converte tudo em string. Passa sempre uma função para números.", ex: "[10, 9].sort();           // [10, 9]\n[10, 9].sort((a, b) => a - b);" },
      { t: "protocolo de iteração", en: "iteration protocol", d: "Um iterável tem Symbol.iterator e devolve um iterador com next(); é isto que for...of e o spread usam.", ex: "for (const c of \"ab\") {}\n[...new Set([1, 1])]" },
      { t: "gerador", en: "generator", d: "Função function* que produz valores a pedido com yield e mantém o estado entre chamadas.", ex: "function* ids() {\n  let n = 0;\n  while (true) yield n++;\n}" },
      { t: "Map", en: "Map", d: "Dicionário com chaves de qualquer tipo, ordem de inserção preservada e .size; um objeto converte tudo em string.", ex: 'const m = new Map([[1, "a"]]);\nm.get(1);' },
      { t: "Set", en: "Set", d: "Coleção de valores únicos, com .has em tempo constante em média — muito melhor que includes em arrays grandes.", ex: "const vistos = new Set(ids);\nvistos.has(42);" },
      { t: "SameValueZero", en: "SameValueZero", d: "Regra de igualdade usada por Set, Map e includes: como ===, mas NaN é igual a NaN.", ex: "[NaN].includes(NaN)   // true\n[NaN].indexOf(NaN)    // -1" },
      { t: "WeakMap", en: "WeakMap", d: "Map cujas chaves não impedem a recolha de lixo; serve para associar dados a objetos sem os prender em memória.", ex: "const meta = new WeakMap();\nmeta.set(elemento, { visto: true });" },
      { t: "módulos ESM", en: "ES modules", d: "import/export estáticos, resolvidos antes de correr, em modo estrito e com âmbito próprio por ficheiro.", ex: 'import { f } from "./util.js";\nexport default f;' },
      { t: "importação dinâmica", en: "dynamic import", d: "import() devolve uma promessa e carrega o módulo só quando é preciso.", ex: 'const m = await import("./pesado.js");' },
      { t: "custo assintótico", en: "time complexity", d: "Como o tempo cresce com o tamanho: includes e indexOf são O(n); Set.has e Map.get são O(1) em média; sort é O(n log n).", ex: "// n grande: constrói um Set em vez de repetir includes" }
    ],
    // ---------- 6. Runtime ----------
    [
      { t: "pilha vs. monte", en: "stack vs. heap", d: "A pilha guarda o contexto das chamadas e é libertada ao retornar; o monte guarda os objetos e depende do coletor.", ex: "// recursão sem paragem: RangeError, pilha cheia" },
      { t: "coletor de lixo", en: "garbage collector", d: "Liberta o que já não é alcançável a partir das raízes; nunca liberta o que ainda tem uma referência viva.", ex: "// alcançável = não libertado, mesmo que não uses" },
      { t: "fuga de memória", en: "memory leak", d: "Memória que continua alcançável sem ser precisa: listeners nunca removidos, intervalos ativos, caches sem limite.", ex: "removeEventListener(\"click\", h);\nclearInterval(id);" },
      { t: "reflow", en: "reflow / layout", d: "Recalcular geometria (posições e tamanhos) de parte da página; é a operação de render mais cara.", ex: "el.style.width = \"50%\";   // agenda reflow" },
      { t: "repaint", en: "repaint", d: "Redesenhar píxeis sem recalcular geometria — mais barato que reflow.", ex: "el.style.color = \"red\";   // só repaint" },
      { t: "layout thrashing", en: "layout thrashing", d: "Alternar escritas e leituras de geometria no mesmo ciclo, forçando reflows síncronos repetidos.", ex: "// mau: escrever, ler offsetHeight, escrever, ler...\n// bom: ler tudo, depois escrever tudo" },
      { t: "composição", en: "compositing", d: "Camadas promovidas à GPU que se movem sem reflow nem repaint. transform e opacity são as propriedades baratas de animar.", ex: "transform: translateX(10px);   /* barato */\nleft: 10px;                    /* reflow */" },
      { t: "Web Worker", en: "Web Worker", d: "Thread paralela sem acesso ao DOM, que comunica por mensagens; é a única forma real de tirar trabalho da thread principal.", ex: 'const w = new Worker("calc.js");\nw.postMessage(dados);' },
      { t: "stream", en: "stream", d: "Processar dados aos pedaços à medida que chegam, em vez de esperar pelo todo — memória constante em vez de proporcional.", ex: "for await (const bloco of resposta.body) {}" },
      { t: "debounce vs. throttle", en: "debounce vs. throttle", d: "Debounce só corre depois de o evento parar; throttle corre no máximo uma vez por intervalo.", ex: "// pesquisa ao escrever: debounce\n// scroll: throttle" },
      { t: "profiling", en: "profiling", d: "Medir onde o tempo é gasto antes de otimizar; o gráfico de chamas mostra a pilha ao longo do tempo.", ex: "// Performance no DevTools: grava, reproduz, lê" }
    ]
  ],

  python: [
    // ---------- 0. Tipos e operadores ----------
    [
      { t: "tipagem dinâmica e forte", en: "dynamic and strong typing", d: "O tipo pertence ao valor e só se conhece em execução, mas não há conversão silenciosa entre tipos incompatíveis.", ex: 'x = 5\nx = "texto"    # ok\n"5" + 5        # TypeError' },
      { t: "divisão real vs. inteira", en: "true vs. floor division", d: "/ devolve sempre float; // arredonda para baixo, mesmo com negativos.", ex: "7 / 2      # 3.5\n7 // 2     # 3\n-7 // 2    # -4" },
      { t: "objeto", en: "object", d: "Em Python tudo é objeto: números, funções, classes e módulos têm identidade, tipo e valor.", ex: "id(1)\ntype(print)   # <class 'builtin_function_or_method'>" },
      { t: "truthy / falsy", en: "truthiness", d: "São falsy: None, False, zero de qualquer tipo numérico e todas as coleções vazias.", ex: "bool([])     # False\nbool([0])    # True" },
      { t: "anotação de tipo", en: "type hint", d: "Documentação opcional verificada por ferramentas externas; o interpretador não a impõe em execução.", ex: "def f(n: int) -> str:\n    return str(n)" },
      { t: "f-string", en: "formatted string literal", d: "String com expressões interpoladas, avaliadas no momento em que a linha corre.", ex: 'n = 3\nf"tenho {n} itens, {n*2} no total"' },
      { t: "operador de identidade", en: "identity operator", d: "is compara se são o mesmo objeto; == compara conteúdo. Usa is só com None, True e False.", ex: "a = [1]; b = [1]\na == b   # True\na is b   # False" },
      { t: "None", en: "None", d: "Objeto único que representa ausência de valor; é o retorno de qualquer função sem return.", ex: "def f(): pass\nf() is None   # True" },
      { t: "vírgula flutuante", en: "floating point", d: "float é IEEE-754 binário; para dinheiro usa decimal.Decimal.", ex: "0.1 + 0.2 == 0.3          # False\nfrom decimal import Decimal" }
    ],
    // ---------- 1. Controlo e funções ----------
    [
      { t: "indentação como sintaxe", en: "significant whitespace", d: "O nível de indentação delimita blocos; não há chavetas nem end.", ex: "if x:\n    faz()\nsegue()" },
      { t: "argumento por omissão mutável", en: "mutable default argument", d: "O valor por omissão é criado uma vez, na definição, e partilhado por todas as chamadas — a armadilha clássica.", ex: "def f(x, lst=None):\n    if lst is None:\n        lst = []" },
      { t: "argumentos posicionais vs. nomeados", en: "positional vs. keyword arguments", d: "*args recolhe posicionais num tuplo; **kwargs recolhe nomeados num dicionário.", ex: "def f(*args, **kwargs):\n    ...\nf(1, 2, cor=\"azul\")" },
      { t: "for...else", en: "for...else", d: "O bloco else de um ciclo corre quando o ciclo termina sem break.", ex: "for x in lista:\n    if x == alvo:\n        break\nelse:\n    print('não encontrado')" },
      { t: "desempacotamento", en: "unpacking", d: "Distribuir os elementos de um iterável por várias variáveis, opcionalmente com resto.", ex: "a, *resto = [1, 2, 3]\nx, y = y, x" },
      { t: "range", en: "range", d: "Sequência preguiçosa de inteiros, com fim exclusivo e passo opcional.", ex: "list(range(1, 5, 2))   # [1, 3]" },
      { t: "lambda", en: "lambda", d: "Função anónima de uma só expressão; sem instruções nem return explícito.", ex: "sorted(p, key=lambda x: x.idade)" },
      { t: "gestor de contexto", en: "context manager", d: "with garante que o recurso é fechado, mesmo com exceção pelo meio.", ex: 'with open("f.txt") as f:\n    dados = f.read()' },
      { t: "exceção", en: "exception", d: "Erro propagado pela pilha até um except que o apanhe; apanha o tipo específico, nunca except: nu.", ex: "try:\n    f()\nexcept ValueError as e:\n    ..." }
    ],
    // ---------- 2. Estruturas e mutabilidade ----------
    [
      { t: "mutável vs. imutável", en: "mutable vs. immutable", d: "list, dict e set alteram-se no sítio; int, str, tuple e frozenset não.", ex: 's = "abc"\ns[0] = "z"   # TypeError' },
      { t: "aliasing", en: "aliasing", d: "A atribuição nunca copia: os dois nomes passam a apontar para o mesmo objeto.", ex: "a = [1]; b = a\nb.append(2)   # a tem [1, 2]" },
      { t: "cópia superficial vs. profunda", en: "shallow vs. deep copy", d: "a[:] e copy.copy duplicam só o nível de fora; copy.deepcopy desce a estrutura toda.", ex: "import copy\nb = copy.deepcopy(a)" },
      { t: "tuplo", en: "tuple", d: "Sequência imutável; é a vírgula que a cria, não os parênteses.", ex: "x = (1)     # int\ny = (1,)    # tuple" },
      { t: "dicionário ordenado por inserção", en: "insertion-ordered dict", d: "Desde a 3.7 o dict garante a ordem de inserção — não é ordenação por chave.", ex: 'd = {"b": 1}; d["a"] = 2\nlist(d)   # ["b", "a"]' },
      { t: "set", en: "set", d: "Coleção não ordenada de elementos únicos e hasháveis, com pertença em tempo constante em média.", ex: "{1, 2, 3} & {2, 3, 4}   # {2, 3}\n42 in vistos" },
      { t: "hashável", en: "hashable", d: "Objeto com hash estável, requisito para ser chave de dict ou elemento de set. Listas não são.", ex: "{[1]: 0}   # TypeError: unhashable" },
      { t: "fatiar", en: "slicing", d: "Extrair uma subsequência com início inclusivo e fim exclusivo, com passo opcional.", ex: "l[1:4]\nl[::-1]     # invertida" },
      { t: "concatenação em ciclo", en: "quadratic string building", d: "Somar strings dentro de um ciclo cria uma nova a cada volta; usa join.", ex: '"".join(partes)   # linear' }
    ],
    // ---------- 3. Compreensões e geradores ----------
    [
      { t: "compreensão de lista", en: "list comprehension", d: "Construir uma lista a partir de um iterável numa só expressão, com filtro opcional.", ex: "[n * 2 for n in nums if n > 0]" },
      { t: "compreensão de dicionário e conjunto", en: "dict / set comprehension", d: "Mesma sintaxe, chavetas: com dois pontos dá dict, sem eles dá set. Chaves repetidas ficam com o último valor.", ex: "{c: i for i, c in enumerate('ab')}\n{c for c in 'aab'}" },
      { t: "iterável vs. iterador", en: "iterable vs. iterator", d: "O iterável sabe produzir iteradores (__iter__); o iterador devolve o próximo elemento (__next__) e esgota-se.", ex: "it = iter([1, 2])\nnext(it)   # 1" },
      { t: "expressão geradora", en: "generator expression", d: "Como a compreensão de lista, mas preguiçosa: parênteses em vez de parênteses retos, memória constante.", ex: "sum(n * n for n in range(10**6))" },
      { t: "gerador", en: "generator function", d: "Função com yield que suspende e retoma, mantendo o estado local entre chamadas.", ex: "def contador():\n    n = 0\n    while True:\n        yield n\n        n += 1" },
      { t: "avaliação preguiçosa", en: "lazy evaluation", d: "Produzir cada valor só quando é pedido; um gerador esgotado não recomeça.", ex: "g = (i for i in range(3))\nlist(g); list(g)   # [0,1,2] e []" },
      { t: "enumerate", en: "enumerate", d: "Percorrer com índice; o segundo argumento é o índice inicial, não o passo.", ex: "for i, v in enumerate(l, 1):\n    ..." },
      { t: "zip", en: "zip", d: "Emparelha iteráveis, parando no mais curto. Para preencher usa itertools.zip_longest.", ex: 'list(zip([1,2,3], "ab"))' },
      { t: "itertools", en: "itertools", d: "Módulo de iteradores compostos: chain, islice, groupby, product, accumulate.", ex: "from itertools import chain\nlist(chain([1], [2]))" }
    ],
    // ---------- 4. Objetos e classes ----------
    [
      { t: "atributo de classe vs. de instância", en: "class vs. instance attribute", d: "O de classe é partilhado por todas as instâncias; o de instância nasce no __init__ e é só dela.", ex: "class C:\n    partilhado = []       # cuidado\n    def __init__(self):\n        self.meu = []" },
      { t: "self", en: "self", d: "Primeiro parâmetro dos métodos, que recebe a instância. É convenção, não palavra reservada.", ex: "def f(self):\n    return self.n" },
      { t: "método dunder", en: "dunder / magic method", d: "Método com nome entre duplos sublinhados, chamado pela sintaxe da linguagem em vez de diretamente.", ex: "def __len__(self):\n    return len(self.itens)   # len(obj)" },
      { t: "__str__ vs. __repr__", en: "__str__ vs. __repr__", d: "__str__ é para o utilizador (print); __repr__ é sem ambiguidade, para depurar. Sem __str__, cai no __repr__.", ex: 'def __repr__(self):\n    return f"C(n={self.n})"' },
      { t: "propriedade", en: "property", d: "Expõe um método como atributo, permitindo cálculo ou validação sem mudar a interface.", ex: "@property\ndef dobro(self):\n    return self.n * 2" },
      { t: "ordem de resolução de métodos", en: "method resolution order (MRO)", d: "Ordem em que Python procura um atributo nas classes-base; super() segue essa ordem, não vai só à mãe.", ex: "C.__mro__\nsuper().f()" },
      { t: "duck typing", en: "duck typing", d: "O que importa é ter os métodos certos, não a classe. Verifica com hasattr ou um Protocol.", ex: 'if hasattr(x, "read"):\n    x.read()' },
      { t: "dataclass", en: "dataclass", d: "Decorador que gera __init__, __repr__ e __eq__ a partir das anotações de campo.", ex: "@dataclass\nclass Ponto:\n    x: int\n    y: int = 0" },
      { t: "decorador", en: "decorator", d: "Função que embrulha outra, substituindo-a pelo resultado; aplica-se com @.", ex: "@lru_cache(maxsize=None)\ndef fib(n): ..." }
    ],
    // ---------- 5. Runtime e módulos ----------
    [
      { t: "cache de módulos", en: "module cache", d: "Um módulo é executado à primeira importação e guardado em sys.modules; as seguintes reutilizam-no.", ex: "import sys\nsys.modules[\"json\"]" },
      { t: "guarda de execução", en: "main guard", d: "Bloco que só corre quando o ficheiro é executado diretamente, não quando é importado.", ex: 'if __name__ == "__main__":\n    main()' },
      { t: "GIL", en: "global interpreter lock", d: "Trava do CPython que impede dois threads de executar bytecode ao mesmo tempo; threads continuam a valer para I/O.", ex: "# CPU: multiprocessing\n# I/O: threading ou asyncio" },
      { t: "contagem de referências", en: "reference counting", d: "Mecanismo principal de libertação de memória; um coletor geracional trata só dos ciclos.", ex: "import sys\nsys.getrefcount(o)" },
      { t: "ambiente virtual", en: "virtual environment", d: "Diretório com um interpretador e dependências próprias, isolando o projeto do sistema.", ex: "python -m venv .venv" },
      { t: "bytecode", en: "bytecode", d: "Instruções intermédias em .pyc, produzidas antes da execução e interpretadas pela máquina virtual.", ex: "import dis\ndis.dis(f)" },
      { t: "asyncio", en: "asyncio", d: "Concorrência cooperativa numa só thread: as corrotinas cedem controlo no await.", ex: "async def f():\n    await asyncio.sleep(1)" },
      { t: "perfilagem", en: "profiling", d: "Medir onde o tempo é gasto antes de otimizar.", ex: "python -m cProfile -s cumtime app.py" },
      { t: "gestão de memória em listas", en: "memory overhead", d: "Uma lista de milhões de inteiros guarda ponteiros para objetos; array ou numpy usam muito menos memória.", ex: "import sys\nsys.getsizeof([0] * 1000)" }
    ]
  ],

  sql: [
    // ---------- 0. SELECT, filtros e NULL ----------
    [
      { t: "ordem lógica de execução", en: "logical query processing order", d: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Por isso um alias do SELECT não existe no WHERE.", ex: "SELECT preco * 2 AS dobro\nFROM p\nWHERE dobro > 10;   -- erro" },
      { t: "NULL", en: "NULL", d: "Marca de valor desconhecido, não é zero nem string vazia; qualquer comparação com = devolve UNKNOWN.", ex: "WHERE col IS NULL     -- certo\nWHERE col = NULL      -- nunca dá linhas" },
      { t: "lógica de três valores", en: "three-valued logic", d: "As condições devolvem TRUE, FALSE ou UNKNOWN, e o WHERE só deixa passar TRUE.", ex: "WHERE preco <> 10\n-- exclui as linhas com preco NULL" },
      { t: "COALESCE", en: "COALESCE", d: "Devolve o primeiro argumento não nulo; a forma normal de dar um valor por omissão.", ex: "COALESCE(desconto, 0)" },
      { t: "DISTINCT", en: "DISTINCT", d: "Elimina linhas duplicadas no conjunto de colunas selecionado, não numa só coluna.", ex: "SELECT DISTINCT cidade, pais FROM c;" },
      { t: "predicado", en: "predicate", d: "Condição booleana que filtra linhas: comparação, BETWEEN, IN, LIKE, IS NULL.", ex: "WHERE data BETWEEN ? AND ?\n  AND nome LIKE 'A%'" },
      { t: "alias", en: "alias", d: "Nome alternativo para coluna ou tabela; visível no ORDER BY mas não no WHERE.", ex: "SELECT p.nome AS produto FROM produtos p;" },
      { t: "DDL vs. DML", en: "DDL vs. DML", d: "DDL define a estrutura (CREATE, ALTER, DROP); DML manipula os dados (SELECT, INSERT, UPDATE, DELETE).", ex: "DROP TABLE t;     -- DDL\nDELETE FROM t;    -- DML" },
      { t: "chave primária vs. estrangeira", en: "primary vs. foreign key", d: "A primária identifica a linha de forma única; a estrangeira aponta para a primária de outra tabela e garante integridade referencial.", ex: "FOREIGN KEY (cliente_id)\n  REFERENCES clientes(id)" }
    ],
    // ---------- 1. Joins e agregação ----------
    [
      { t: "INNER JOIN", en: "inner join", d: "Só devolve os pares que casam nos dois lados; sem correspondências, zero linhas.", ex: "FROM a JOIN b ON b.a_id = a.id" },
      { t: "LEFT JOIN", en: "left outer join", d: "Preserva todas as linhas da esquerda e preenche o lado direito com NULL quando não há par.", ex: "FROM clientes c\nLEFT JOIN encomendas e ON e.cliente_id = c.id" },
      { t: "produto cartesiano", en: "cross join", d: "Cada linha de uma tabela com cada linha da outra; normalmente é sintoma de ON esquecido.", ex: "FROM a, b   -- sem WHERE: n × m linhas" },
      { t: "filtro no ON vs. no WHERE", en: "join predicate vs. filter", d: "Num LEFT JOIN, a condição no WHERE sobre a tabela da direita anula o efeito do LEFT.", ex: "LEFT JOIN e ON e.cliente_id = c.id\n  AND e.estado = 'ativa'   -- no ON" },
      { t: "agregação", en: "aggregate function", d: "COUNT, SUM, AVG, MIN e MAX colapsam um grupo num valor e ignoram NULL — exceto COUNT(*).", ex: "COUNT(*)      -- todas as linhas\nCOUNT(col)    -- só as não nulas" },
      { t: "GROUP BY", en: "GROUP BY", d: "Divide as linhas em grupos; tudo no SELECT tem de estar agregado ou no GROUP BY.", ex: "SELECT cidade, COUNT(*)\nFROM c GROUP BY cidade;" },
      { t: "HAVING", en: "HAVING", d: "Filtra grupos depois da agregação; WHERE filtra linhas antes.", ex: "GROUP BY cidade\nHAVING COUNT(*) > 10" },
      { t: "cardinalidade da junção", en: "join cardinality", d: "Juntar com uma tabela que tem vários pares multiplica as linhas e inflaciona os SUM.", ex: "-- SUM depois de join 1:N conta a mais" },
      { t: "SELF JOIN", en: "self join", d: "Juntar uma tabela a si própria, com dois aliases, para relacionar linhas entre si.", ex: "FROM emp e JOIN emp chefe\n  ON e.chefe_id = chefe.id" }
    ],
    // ---------- 2. Subconsultas, CTE e janelas ----------
    [
      { t: "expressão de tabela comum", en: "common table expression (CTE)", d: "Bloco WITH nomeado, visível só nessa consulta, que a torna legível de cima para baixo.", ex: "WITH recentes AS (\n  SELECT * FROM e WHERE data > ?\n)\nSELECT * FROM recentes;" },
      { t: "subconsulta escalar", en: "scalar subquery", d: "Subconsulta que devolve uma só linha e uma só coluna, usável onde se espera um valor.", ex: "SELECT (SELECT MAX(preco) FROM p) AS topo;" },
      { t: "subconsulta correlacionada", en: "correlated subquery", d: "Refere uma coluna da consulta exterior, pelo que em teoria corre uma vez por linha.", ex: "WHERE EXISTS (\n  SELECT 1 FROM e WHERE e.cliente_id = c.id\n)" },
      { t: "NOT IN com NULL", en: "NOT IN NULL trap", d: "Se a subconsulta devolver algum NULL, NOT IN não devolve linha nenhuma. Usa NOT EXISTS.", ex: "WHERE NOT EXISTS (...)   -- seguro" },
      { t: "função de janela", en: "window function", d: "Calcula sobre um conjunto de linhas relacionadas sem colapsar o resultado, ao contrário do GROUP BY.", ex: "SUM(v) OVER (PARTITION BY cliente_id)" },
      { t: "ROW_NUMBER, RANK, DENSE_RANK", en: "ranking functions", d: "ROW_NUMBER numera sempre em sequência; RANK repete nos empates e salta; DENSE_RANK repete sem saltar.", ex: "ROW_NUMBER() OVER (\n  PARTITION BY cliente_id ORDER BY data DESC\n)" },
      { t: "PARTITION BY vs. GROUP BY", en: "PARTITION BY vs. GROUP BY", d: "PARTITION divide para o cálculo mas mantém todas as linhas; GROUP BY reduz a uma linha por grupo.", ex: "AVG(preco) OVER (PARTITION BY categoria)" },
      { t: "UNION vs. UNION ALL", en: "UNION vs. UNION ALL", d: "UNION remove duplicados e por isso paga ordenação ou hash; UNION ALL devolve tudo e é mais barato.", ex: "SELECT a FROM t1\nUNION ALL\nSELECT a FROM t2;" },
      { t: "vista", en: "view", d: "Consulta guardada com nome, reavaliada a cada uso; a materializada guarda o resultado e precisa de atualização.", ex: "CREATE VIEW ativos AS\n  SELECT * FROM c WHERE ativo;" }
    ],
    // ---------- 3. Desempenho e transações ----------
    [
      { t: "índice", en: "index", d: "Estrutura ordenada à parte que troca espaço e custo de escrita por procuras muito mais rápidas.", ex: "CREATE INDEX idx_email ON clientes(email);" },
      { t: "varrimento completo", en: "full table scan", d: "Ler todas as linhas por não haver índice utilizável; aceitável em tabelas pequenas, fatal em grandes.", ex: "-- EXPLAIN mostra Seq Scan / ALL" },
      { t: "predicado sargable", en: "sargable predicate", d: "Condição que o motor consegue resolver pelo índice; aplicar uma função à coluna destrói essa possibilidade.", ex: "WHERE data >= '2024-01-01'\n  AND data <  '2025-01-01'" },
      { t: "índice de cobertura", en: "covering index", d: "Índice que já contém todas as colunas pedidas, evitando ir buscar a linha à tabela. SELECT * costuma anulá-lo.", ex: "CREATE INDEX ix ON t(a) INCLUDE (b);" },
      { t: "plano de execução", en: "execution plan", d: "O que o otimizador decidiu fazer: que índices usa, que junções faz e por que ordem. Lê-se com EXPLAIN.", ex: "EXPLAIN ANALYZE SELECT ...;" },
      { t: "transação", en: "transaction", d: "Conjunto de operações que é aplicado por inteiro ou desfeito por inteiro.", ex: "BEGIN;\nUPDATE ...;\nCOMMIT;   -- ou ROLLBACK" },
      { t: "ACID", en: "ACID", d: "Atomicidade, consistência, isolamento e durabilidade: as garantias de uma transação.", ex: "-- ROLLBACK: atomicidade em ação" },
      { t: "nível de isolamento", en: "isolation level", d: "Quanto uma transação vê do trabalho em curso das outras; níveis mais baixos são mais rápidos e mais sujeitos a anomalias.", ex: "SET TRANSACTION ISOLATION LEVEL\n  READ COMMITTED;" },
      { t: "impasse", en: "deadlock", d: "Duas transações à espera uma da outra; o motor mata uma delas. Evita-se acedendo às tabelas sempre pela mesma ordem.", ex: "-- ordem de bloqueio consistente" },
      { t: "N+1", en: "N+1 query problem", d: "Uma consulta para a lista e mais uma por cada elemento; resolve-se com um JOIN ou um IN.", ex: "WHERE cliente_id IN (?, ?, ?)" }
    ]
  ]
};

// ponytail: validação mínima; garante que os níveis da referência batem certo com os do quiz
for (const [id, niveis] of Object.entries(CONCEITOS)) {
  console.assert(QUIZZES[id], `CONCEITOS.${id}: não há quiz com este id`);
  console.assert(
    niveis.length === QUIZZES[id].niveis.length,
    `CONCEITOS.${id}: ${niveis.length} níveis, mas o quiz tem ${QUIZZES[id].niveis.length}`
  );
  niveis.flat().forEach((c, i) => console.assert(c.t && c.en && c.d, `CONCEITOS.${id}[${i}]: campo em falta`));
}
