# Instruções para agentes

## Orientações de implementação

- Confira o código existente antes de descrever ou alterar comportamentos.
- Siga os padrões e a arquitetura já adotados no projeto.
- Prefira as linguagens, componentes e dependências existentes. Não adicione dependências sem necessidade concreta.
- Mantenha interfaces responsivas e acessíveis, com elementos semânticos, rótulos claros e estados de foco visíveis.
- Atualize a documentação quando mudanças alterarem comandos, requisitos ou a descrição do projeto.

## ESLint e Prettier

- Siga `eslint.config.mjs`, que usa as regras de Core Web Vitals do Next.js e `eslint-config-prettier` para evitar conflitos com a formatação.
- Siga os padrões do Prettier definidos por `.prettierrc.json` e respeite as exclusões de `.prettierignore`.
- Use `npm run format` para formatar os arquivos quando a formatação for solicitada.
- Não desative regras nem adicione exclusões apenas para ocultar problemas.

## Verificação

- Não execute testes automatizados, a menos que o usuário peça explicitamente.
- Para validar mudanças, use apenas verificações solicitadas; não inicie serviços ou processos persistentes sem necessidade.
- Quando solicitado, use `npm run lint` para verificar o código com ESLint e `npm run format:check` para verificar a formatação sem alterar arquivos.
- `npm run build` não executa ESLint nem Prettier automaticamente; essas verificações usam os comandos próprios acima.
