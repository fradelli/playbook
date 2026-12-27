# Kaizen · Aurora Padrão

Kaizen aproxima o planejamento diário da prática. Ao comparar o que planejou com o que fez nos treinos, na alimentação e nos hábitos, cada pessoa pode escolher um pequeno ajuste para amanhã.

## Melhoria contínua

O sol traz a energia dos dias de verão à beira-mar. É o impulso para se movimentar, realizar o que se planejou e aproveitar melhor cada dia.

## Identidade

Use a esfera circular Aurora sem sombra ou halo. Preserve o gradiente, a orientação e as proporções. Não acrescente linhas, raios ou texturas. Reserve no mínimo 25% do diâmetro em cada lado e entre símbolo e nome. Para medir a área visível, considere alfa ≥ 10.

A marca kaizen usa Figtree ExtraBold 800 em minúsculas. Títulos usam Figtree Bold 700 e textos usam IBM Plex Sans Regular 400. As fontes estão rasterizadas nas assinaturas.

## Cores do sol

Aurora combina seis tons sólidos padrão do @fradelli/ui. O mapa de cor usa a luminosidade da matriz escura e uma transição diagonal. Use a mesma esfera em fundos claros e escuros.

| Posição | Cor | Hex |
| --- | --- | --- |
| 0% | Ciano | #65C8D0 |
| 20% | Verde | #7BC8A4 |
| 40% | Dourado | #F2CF63 |
| 60% | Laranja | #F0A866 |
| 80% | Rosa | #E58AB7 |
| 100% | Roxo | #B79AF2 |

## Cores de apoio do @fradelli/ui

Neutros #0B0B0C, #141416, #151515, #1C1C1F, #242428, #2B2B30, #9B9BA3 e #F4F4F5. Apoio em dourado #F2CF63, pêssego #E5BA9C, sálvia #A8D5BA e lilás #BCA7E8.

O board reúne as 18 cores sólidas e 8 neutras.

## Arquivos e aplicações

- brand-board.png apresenta as regras em 2400 × 1600 px.
- sources/ guarda o ZIP anterior e a matriz escura original de 1254 px, ambos intactos. A matriz clara está no ZIP.
- exports/symbol/ contém PNGs de 1024, 512 e 256 px. Use transparent em composições próprias e dark ou light em fundos opacos.
- exports/lockup/ contém assinaturas horizontal e empilhada transparentes de 2048 px de largura. Escolha on-dark para fundos escuros e on-light para claros.
- exports/social/ contém a capa Open Graph de 1200 × 630 px e o avatar quadrado de 1024 px.

## Next.js

Copie o conteúdo de nextjs/app/ para app/ ou src/app/ no App Router. icon.png é transparente com 1024 px. apple-icon.png é opaco com 180 px. favicon.ico contém 16, 32, 48 e 64 px. Mantenha o favicon na raiz de app.

Copie nextjs/public/icons/ para public/icons/. No array icons do manifesto existente, inclua /icons/icon-192.png e /icons/icon-512.png com sizes 192x192 e 512x512 e purpose any. Para /icons/maskable-512.png use sizes 512x512 e purpose maskable. Todos usam image/png. A esfera fica dentro do círculo seguro de 80%. Para compartilhamento, copie a capa para public/ e aponte metadata.openGraph.images para sua URL.

## Sol Vivo

Reserve o brilho para ocasiões especiais no header. Em CSS ou Tailwind, module discretamente a luz interna e faça o halo respirar em ciclos de 8 a 10 segundos. No hover, aumente levemente o brilho. Mantenha posição, escala e orientação fixas. Com prefers-reduced-motion: reduce, desative animações e transições. Os arquivos são estáticos.

## Limitações

As duas matrizes RGB são opacas e diferem levemente. O recorte circular da versão Aurora remove o halo e aplica a paleta aprovada. A transparência foi criada no recorte. A esfera de origem tem cerca de 646 px úteis e as saídas maiores usam reamostragem. Não há vetor. A revisão de ícones foi visual em tamanhos de referência, sem testes em aparelhos físicos.
