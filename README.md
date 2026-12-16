# Portfólio de Iasmin Kubis

Site em React e Vite com páginas em português e inglês.

## Desenvolvimento

Instale as dependências com `npm ci` e rode `npm run dev`.
Use `npm run lint`, `npm run build` e `npm run preview` para validar a versão de produção.

## Contato

O botão de contato abre um rascunho no aplicativo de e-mail do visitante. O endereço público padrão é iasmin.kubis@outlook.com. Para alterá-lo, configure `VITE_CONTACT_EMAIL` no .env ou na Vercel e gere o build novamente. Um valor vazio oculta o endereço e mantém a opção de copiar a mensagem.

## Publicação

A saída do Vite fica em `dist/`. O arquivo `vercel.json` permite abrir diretamente /sobre, /projetos e /contato. A abertura animada aparece na primeira visita à página inicial da sessão.
