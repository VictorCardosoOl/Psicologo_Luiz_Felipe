# 🧠 Terapia Cognitivo-Comportamental: A Plataforma

> "O código pode não compilar de primeira, mas a sua saúde mental precisa estar em dia."

Bem-vindo ao repositório oficial do consultório de psicologia clínica de **Luiz Felipe Braziliano De Oliveira**. Este não é apenas um site estático; é uma **aplicação Server-Side Rendered (SSR) construída em Next.js (App Router)**, focada em extrema performance, acessibilidade e SEO técnico.

Se você é um recrutador, dev ou arquiteto de software lendo isso, saiba que cada detalhe aqui foi pensado com carinho. E sim, evitamos gambiarras tanto quanto evitamos crenças limitantes.

---

## 🛠 Arquitetura e Decisões Técnicas

Aqui estão os bastidores da mente deste projeto:

- **Next.js (App Router):** Escolhido para garantir que o Google (e outros robôs) leiam as meta tags e o conteúdo instantaneamente através do SSR (Server-Side Rendering). Além disso, a navegação via SPA no client-side deixa tudo incrivelmente fluido.
- **Tailwind CSS + Variáveis CSS:** Nada de sofrer com `style.css` de 5 mil linhas. Utilizamos utilitários para criar uma interface Premium (Glassmorphism, cores em tons `stone` super sofisticadas) que funciona em qualquer tela e escala graciosamente.
- **GSAP (GreenSock) & Lenis:** As animações não são enfeites; são coreografias. GSAP entrega a robustez para *Text Reveals* e efeitos magnéticos, enquanto Lenis Scroll garante que a rolagem do usuário seja suave como manteiga a 60fps (sem sacrificar a bateria do celular dele, claro!).
- **Data Layer (SoC):** Separamos os "dados" da "apresentação". Todos os textos, serviços e dados de transtornos ficam isolados em `/src/constants/data.ts`. Isso facilita a manutenção sem quebrar os componentes React.
- **DevOps (Husky + Commitlint + Lint-staged + Github Actions):** O código só sobe se estiver nos trinques. Padronizamos os commits (*Conventional Commits*) e só passamos o pente fino nos arquivos modificados antes de confirmar, garantindo a integridade do `main` com CI/CD em cloud.

## 🚀 Como Rodar Localmente

É fácil, não causa ansiedade:

```bash
# Clone a repo
git clone https://github.com/VictorCardosoOl/Psicologo.git

# Entre na pasta
cd Psicologo

# Instale os pacotes (prometo que o NPM vai ser rápido)
npm install

# Suba o servidor Next.js
npm run dev
```

Vá para `http://localhost:3000` e respire fundo.

## 🌟 O Desafio

O objetivo não era apenas construir uma *Landing Page* institucional, mas uma **experiência digital acolhedora**. Quando o usuário (que pode estar passando por um momento difícil) acessa o site, a UI precisa não ser agressiva. As cores amenas, transições sutis e espaçamentos generosos (o famoso *whitespace*) atuam quase como um "suspiro" visual, preparando o terreno para a Terapia Cognitivo-Comportamental (TCC).

---
*Feito com TypeScript, paciência e muito café. Desenvolvido para transformar mentes e portfólios.*
