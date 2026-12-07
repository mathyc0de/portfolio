# Para o Matheus: o que ficou pronto e o que depende de você

**Branch:** `redesign`. Ela não foi mergeada na `main`: o merge publica o site automaticamente, então essa decisão é sua.

> **Push:** se `git log origin/redesign` não existir, o push automático não passou (a verificação de permissões do terminal falhou repetidamente durante a noite). Os commits estão salvos localmente; rode `git push -u origin redesign`.

**Revisão independente:** um agente revisor testou o site em 360/390/820/1440 px, nos temas claro e escuro, em EN e PT, com teclado, leitor de tela e movimento reduzido. Os 9 problemas P0/P1 que ele apontou foram corrigidos no commit `fix: apply design review`.

## Como ver localmente

```bash
git checkout redesign
npm install
npm run dev   # abre em http://localhost:4321/portfolio/  (PT: /portfolio/pt/)
```

## O que foi feito

- **Stack nova:** Astro 7, gerando um site estático gratuito no GitHub Pages, o mesmo lugar de hoje.
- **Planejamento com vários agentes**, tudo em `plans/`:
  - três direções visuais independentes (A: editorial, B: Signal, C: product)
  - uma estratégia de conteúdo pensada para recrutadores
  - a decisão final (`plans/design/decision.md`): **Signal**, com ideias aproveitadas das outras duas
- **Identidade visual:**
  - colchetes de detecção (inspirados em YOLO e ByteTrack) e IDs de trilha (T01 Mobile, T02 LLM, T03 Visão, T04 Quantum) que se repetem por toda a página
  - um painel no hero com nuvem de pontos rastreados e a sua foto enquadrada como "detecção"
  - nada de terminal
- **Conteúdo reescrito** para o posicionamento "Software Engineer · AI/ML", sem inventar nenhum número. As correções do `RECOMMENDED_CHANGES.md` foram aplicadas:
  - SafEye começando em fevereiro de 2024
  - inglês "profissional completo"
  - headline sem "Fullstack"
  - nome real direto no HTML
- **Bilíngue de verdade:** `/portfolio/` em inglês e `/portfolio/pt/` em português, com hreflang, Open Graph e JSON-LD.
- **Desempenho:**
  - o GIF do SafEye (5,6 MB) virou um MP4 de cerca de 0,3 MB, que só toca quando aparece na tela
  - as imagens são otimizadas no build
  - quase nenhum JavaScript
- **Acessibilidade:**
  - contraste AA nos dois temas
  - foco visível
  - respeito a "reduzir movimento"
  - skip link
- **Prévia de link:** `public/og-en.png` e `public/og-pt.png`, com nome, cargo e foto.

## Pendências: só você pode resolver

Tudo é editado em `src/data/content.ts`. Os itens marcados como **(oculto)** ficam escondidos até você preencher.

1. **E-mail de contato (oculto).** Libera o botão "Enviar e-mail".
2. **Currículo em PDF (oculto).** Coloque os PDFs em `public/` e preencha `cvUrl`. Isso libera o botão "CV" na navegação e o "Baixar currículo" no hero. **Corrija também o link do portfólio dentro dos currículos** para o endereço com `portfolio` em minúsculo.
3. **Formação (oculto):** curso, universidade e previsão de conclusão. É a maior lacuna para recrutadores.
4. **Localização e modelo de trabalho (oculto):** cidade, país, remoto/híbrido.
5. **Números que fortaleceriam o site:**
   - instalações e nota do Granosi
   - mAP/acurácia do pipeline de pesca
   - tamanho do time do SafEye
   - mês de início no Quantum C3
6. **Confirmações:**
   - "TLR7" é **TRL 7**? Se for, vale citar.
   - TypeScript no SophIA e Python/PyTorch na pesca estão corretos para virar tags?
   - "3+ anos de Flutter" ainda vale, ou já são 4+?
7. **Screenshots reais do Granosi.** Hoje o card usa o ícone do app.
8. **Headline no LinkedIn e nos currículos.** Alinhe com "Software Engineer · AI/ML".

A lista completa e comentada está em `plans/content-strategy.md` §9.

## Limpeza opcional

Arquivos antigos que não são mais usados pelo build:
- `assets/content.js`
- `src/assets/images/safeye.gif` e os SVGs placeholder em `src/assets/images/`
- `RECOMMENDED_CHANGES.md` (já aplicado)

Não apaguei esses arquivos de forma automática; remova quando quiser.
