# suna · Guia de identidade · Tons sólidos

O Suna nasceu para aproximar jogadores, quadras e academias em torno dos esportes de areia. Em japonês, Suna (砂) significa areia. O som também lembra *sun*, sol em inglês. Os quatro grãos vistos ao microscópio têm contornos próprios e representam a diversidade de quem joga.

## Símbolo e cores

A fonte histórica em `sources/suna-logo-source.png` é o PNG RGBA de 1254 × 1254 px, copiado sem reencodificação. Use as exportações para a identidade atual. Esta versão substitui as cores originais pela paleta sólida de @fradelli/ui e mantém o alfa de cada pixel antes do redimensionamento.

| Posição | Original aproximado | Tom sólido |
|---|---|---|
| Superior esquerdo | Amarelo areia #F4C06B | Dourado #F2CF63 |
| Superior direito | Verde água #BCD4CB | Verde #7BC8A4 |
| Inferior esquerdo | Terracota #D2836C | Laranja #F0A866 |
| Inferior direito | Lilás #C7AFDA | Roxo #B79AF2 |

Mantenha os quatro grãos juntos, com essas cores, formas, proporções, posições e orientação. Evite cortes, efeitos, versões monocromáticas e elementos adicionais. Reserve em cada lado pelo menos 25% da largura visível do símbolo, inclusive entre ele e o nome. A medição considera alfa ≥ 10. A caixa original mede 745 × 714 px.

## Tipografia e assinaturas

Escreva **suna** em minúsculas com Figtree ExtraBold 800. Use Figtree Bold 700 nos títulos e IBM Plex Sans Regular 400 no corpo. As fontes não acompanham o kit.

Em `exports/lockup/`, escolha `suna-horizontal-on-dark-2048.png` ou `suna-horizontal-on-light-2048.png` para cabeçalhos (2048 × 798). Para espaços verticais, use `suna-stacked-on-dark-2048.png` ou `suna-stacked-on-light-2048.png` (2048 × 2120). Todos têm transparência. A variante on-dark traz o nome em #F4F4F5 para fundos escuros. A on-light usa #0B0B0C para fundos claros.

## Arquivos

- `brand-board.png` reúne as aplicações e os tokens em 2400 × 1600 px. Este README é o guia de uso.
- `exports/symbol/suna-transparent-{1024,512,256}.png` contém o símbolo transparente nos três tamanhos quadrados. As séries `suna-dark` e `suna-light` têm os mesmos tamanhos e fundos opacos #0B0B0C e #F4F4F5.
- `exports/social/suna-avatar-1024.png` é o avatar quadrado em fundo escuro. `suna-og-1200x630.png` é a assinatura horizontal para compartilhamento em redes sociais.

## Integração com Next.js

Copie o conteúdo de `nextjs/app/` para o diretório do App Router (app ou src/app). Confira se há ícones antigos no mesmo caminho. O arquivo icon.png é transparente (1024 px), apple-icon.png tem fundo escuro opaco (180 px) e favicon.ico inclui 16, 32, 48 e 64 px.

Copie `nextjs/public/icons/` para public/icons na raiz do aplicativo. Inclua estas entradas na lista icons do manifesto.

```json
[
  {"src":"/icons/icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},
  {"src":"/icons/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},
  {"src":"/icons/maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}
]
```

Os dois ícones de uso geral são transparentes. A versão maskable tem fundo escuro opaco e mantém os grãos no círculo central de diâmetro igual a 80% do lado. Para o Open Graph, copie a arte social para public e referencie o caminho em metadata.openGraph.images.

## Limitações

O símbolo não foi vetorizado. O kit não contém vetores. Use PNG no tamanho adequado e evite ampliações. A redução proporcional com Pillow e LANCZOS mistura pixels nas bordas. Em 16 px as quatro cores continuam visíveis, mas parte da separação entre os grãos se perde. A visualização em 24 px foi simulada a partir de 32 px.

SHA-256 do original e da cópia — 7c56107772f65cf9b7a44225f6d0249db964095b8e5756a0a518e40a43ac77db

## Paleta compartilhada · @fradelli/ui

### Sólidas

#F2CF63 #E5BA9C #F0A866 #F08D6A #F07878 #E8A0A6 #E58AB7 #D58CDA #B79AF2 #BCA7E8 #868FE7 #7DA7F2 #A9C5E8 #65C8D0 #7BC8A4 #A8D5BA #B6D16E #FF6673

### Neutros

#0B0B0C #141416 #151515 #1C1C1F #242428 #2B2B30 #9B9BA3 #F4F4F5
