# Painel de Criação · Grupo Talks

Área restrita da equipe de marketing para criar e editar o conteúdo do
[site oficial do Grupo Talks](https://gtalksmkt.github.io/site-grupo-talks/):

- **Banners** da página inicial: título, foto (computador e celular), botão e destino, selo, frase, cor.
- **Blog**: título, subtítulo, autor, data e horário (data futura = agendada), categoria, marca, capa,
  texto em blocos (texto, intertítulo, citação, imagem com legenda) e o botão de curso no fim da matéria.
- **Histórico** de tudo o que foi publicado e por quem.
- **Acessos**: só quem um administrador cadastrar entra.

Tudo que é publicado aqui grava direto no repositório `gtalksmkt/site-grupo-talks`
(`dados/banners.json`, `dados/blog.json` e fotos em `img/painel/`). O site atualiza sozinho em 1 a 2 minutos.

## Como funciona

1. Cada pessoa edita um **rascunho** (fica salvo no navegador dela) e vê a pré-visualização, que é o
   próprio site oficial carregado com as alterações, no computador e no celular.
2. **Publicar** grava tudo num commit só. Se outra pessoa publicou ao mesmo tempo, o painel junta as duas versões.
3. A chave do GitHub fica em `painel/acessos.json` (no repositório do site) **criptografada com a senha de
   cada pessoa** (PBKDF2 + AES-GCM). Sem a senha certa ninguém consegue publicar.

## Primeiro uso (uma vez só, pelo administrador)

1. Na conta `gtalksmkt`, crie um *fine-grained token*: acesso só ao repositório `site-grupo-talks`,
   permissão **Contents: Read and write**.
2. Abra o painel, preencha nome, e-mail, senha e cole o token. Você vira o primeiro administrador.
3. Em **Acessos**, cadastre a equipe. O painel gera uma senha provisória para enviar a cada pessoa.

Alguém saiu da equipe? Menu do seu nome → **Trocar a chave do GitHub** (todos recebem senha nova)
e apague o token antigo no GitHub.

## Rodar no computador

`powershell -File ..\grupotalks-site\serve.ps1 -Root . -Port 8860` e abra `http://localhost:8860`.
No localhost a pré-visualização usa o site local (porta 8858). `?demo` abre o painel sem login e sem gravar nada.
