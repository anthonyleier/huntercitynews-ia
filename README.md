# huntercitynews-ia
Implementação do https://tabnews.com.br utilizando agentes de IA

Next.js 16.2.12 com App Router. Requer Node.js 20.9 ou superior.

A página inicial exibe o aviso “Em Construção”, um link para o TabNews e uma
animação de entrada com `react-confetti`. A biblioteca da animação é carregada
separadamente, quando o navegador estiver ocioso (com prazo de 1 segundo), ou
após 200 ms em navegadores sem `requestIdleCallback`. A animação respeita
`prefers-reduced-motion` e remove o canvas e seus listeners ao terminar.

O total de publicações é consultado no
servidor, com cache e revalidação de 60 segundos, pelo cabeçalho `x-pagination-total-rows` da API
pública `https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new`.
A estratégia `new` inclui todas as publicações; a estratégia padrão `relevant`
contabiliza apenas as publicações selecionadas como relevantes.
O Next.js revalida os dados em segundo plano após esse intervalo; o contador
pode exibir o valor anterior enquanto a atualização acontece. A página também
é reutilizada entre acessos com revalidação de 60 segundos.
Quando a consulta estiver pendente, apenas o contador fica em carregamento:
o restante da página pode ser enviado imediatamente com `Suspense`.
Se a consulta falhar ou ultrapassar 10 segundos, o contador informa a
indisponibilidade. Essa mensagem também pode permanecer até a próxima
revalidação da página.

Para desenvolver:

```sh
npm install
npm run dev
```

Acesse http://localhost:3000.

Para executar em produção:

```sh
npm run build
npm start
```
