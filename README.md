# AuraFX — O Futuro do Câmbio Global ⚡🌐

O **AuraFX** é um conversor de moedas digital moderno com uma interface futurista baseada em *Glassmorphism*[cite: 14, 16]. O projeto foi desenvolvido utilizando tecnologias web puras (Vanilla) para oferecer conversões monetárias rápidas, fluidas e precisas, utilizando dados reais de mercado atualizados dinamicamente.

---

## ✨ Funcionalidades Principais

- **Conversão em Tempo Real:** Integração com API de câmbio para obter taxas de mercado atualizadas de forma síncrona[cite: 14, 15].
- **Interface Inteligente de Busca:** Menus dropdown customizados com barras de pesquisa integradas e filtragem em tempo real para encontrar qualquer moeda rapidamente[cite: 14, 15].
- **Inversão de Fluxo (Swap):** Botão interativo que inverte as moedas de origem e destino instantaneamente com efeitos visuais de rotação[cite: 14, 15, 16].
- **Histórico de Atividades:** Painel com as últimas operações realizadas salvas automaticamente no navegador para consultas rápidas[cite: 14, 15].
- **Modo Escuro & Claro (Light/Dark Mode):** Suporte nativo a temas visuais com troca suave de cores e ícones adaptativos[cite: 14, 15, 16].
- **Indicador de Mercado Ticker:** Um painel lateral estilo *live ticker* que exibe o valor direto da moeda selecionada com um indicador pulsante de sincronização[cite: 14, 15, 16].
- **Performance Otimizada (Debounce):** O sistema de conversão conta com um controle de *debounce* de 300ms no campo de digitação, evitando requisições desnecessárias e travamentos na interface.
- **Cópia Rápida:** Botão para copiar o resultado calculado para a área de transferência com feedback visual de sucesso[cite: 14, 15].

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído seguindo os padrões modernos de desenvolvimento web sem dependências de frameworks externos:

- **HTML5:** Estrutura semântica focada em acessibilidade.
- **CSS3 Avançado:** Uso extensivo de variáveis de ambiente (`:root`), Grid Layout, Flexbox, desfoques de fundo (*Glassmorphism*) e animações de pulso controladas por `@keyframes`[cite: 16].
- **Vanilla JavaScript (ES6+):** Manipulação assíncrona do DOM via `Fetch API`, controle de fluxo, debounce e persistência de dados.
- **FontAwesome & Google Fonts:** Tipografia moderna (Plus Jakarta Sans) e pacote completo de ícones vetoriais[cite: 14].

---

## 📂 Estrutura de Arquivos

```bash
├── index.html      # Estrutura principal da aplicação, dropdowns e componentes
├── style.css       # Estilizações gerais, paletas cibernéticas e responsividade
└── script.js       # Consumo de API, lógica de conversão, debounce e histórico
