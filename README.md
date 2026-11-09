# huntercitynews-ia
Implementação do https://tabnews.com.br utilizando agentes de IA

Next.js 16.2.12 com App Router. Requer Node.js 20.9 ou superior.

A página inicial exibe o aviso “Em Construção”, um link para o TabNews e uma
animação de entrada com `react-confetti`. O total de publicações é consultado no
servidor a cada acesso, sem cache, pelo cabeçalho `x-pagination-total-rows` da API
pública `https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new`.
A estratégia `new` inclui todas as publicações; a estratégia padrão `relevant`
contabiliza apenas as publicações selecionadas como relevantes.
Se a consulta falhar ou ultrapassar 10 segundos, a página informa a indisponibilidade.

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
