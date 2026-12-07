# Para o Matheus: o que ficou pronto e o que depende de você

**Branch:** `redesign`. Ela não foi mergeada na `main`: o merge publica o site automaticamente, então essa decisão é sua.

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

## Pendências

Já resolvido: e-mail, currículo (`public/cv/matheus-silveira-cv.pdf`), formação, localização e modelo de trabalho, TRL 7, tags (TypeScript, Python/PyTorch, Flask, OpenCV), screenshots do Granosi, remoção do Quantum C3 e limpeza dos arquivos antigos.

O que ainda falta:

1. **Números** (quando existirem): instalações e nota do Granosi, mAP/acurácia da pipeline de pesca, tamanho do time do SafEye.
2. **Currículo:** corrija "TLR7" para **TRL 7** no PDF e reenvie o arquivo para `public/cv/`. O PDF ainda cita "AI/ML Engineer" no título; considere alinhar com "Software Engineer · AI/ML".
3. **Headline do LinkedIn:** alinhe com "Software Engineer · AI/ML".
4. **Publicar:** faça merge de `redesign` na `main` (o deploy no GitHub Pages é automático).

Tudo é editado em `src/data/content.ts`.
