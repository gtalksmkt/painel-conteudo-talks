/* =====================================================================
   PAINEL DE CRIAÇÃO · GRUPO TALKS — configuração
   O painel grava direto no repositório do site oficial. Cada publicação
   vira um commit no GitHub e o site atualiza sozinho em 1 a 2 minutos.
   ===================================================================== */
window.PAINEL = {
  repo: 'gtalksmkt/site-grupo-talks',            // repositório do site oficial
  branch: 'main',
  site: 'https://gtalksmkt.github.io/site-grupo-talks/',
  files: {
    banners: 'dados/banners.json',               // banners da página inicial
    blog: 'dados/blog.json',                     // matérias e categorias do blog
    acessos: 'painel/acessos.json'               // cadastros da equipe (chave criptografada)
  },
  uploads: 'img/painel/'                         // onde entram as fotos enviadas pelo painel
};

/* Rodando no computador (localhost), a pré-visualização usa o site local */
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.PAINEL.site = 'http://localhost:8858/';
