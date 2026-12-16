# Portfólio de Iasmin Kubis

Site em React e Vite com páginas em português e inglês.

## Desenvolvimento

Instale as dependências com `npm ci` e rode `npm run dev`.
Use `npm run lint`, `npm run build` e `npm run preview` para validar a versão de produção.

## Contato

Para abrir o aplicativo de e-mail do visitante, configure `VITE_CONTACT_EMAIL` em um arquivo .env local ou nas variáveis da Vercel e gere o build novamente. O endereço fica público. Sem essa variável, o visitante pode copiar a mensagem e acessar o GitHub. O site não envia e-mails por conta própria.

## Publicação

A saída do Vite fica em `dist/`. O arquivo `vercel.json` permite abrir diretamente /sobre, /projetos e /contato. A abertura animada aparece na primeira visita à página inicial da sessão.
