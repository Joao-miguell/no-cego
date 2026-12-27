# Nó cego

Jogo de desembaraçar cordas em 3D, com uma torre de 30 níveis e um modo infinito que gera as fases no próprio aparelho.

**Jogar:** https://joao-miguell.github.io/no-cego/

No iPhone, abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início. Depois da primeira abertura, funciona sem internet.

- `index.html`: o jogo inteiro (física das cordas, gerador de fases, desenho e interface)
- `sw.js`: guarda os arquivos no aparelho. A cada mudança no jogo, troque o nome do cache em `C`
- `three.min.js`: three.js r128 (licença MIT)
- `lilita.woff2`, `rubik-*.woff2`: fontes Lilita One e Rubik (licença OFL)
