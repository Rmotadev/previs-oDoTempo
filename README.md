# 🌤️ Previsão Real - App de Previsão do Tempo

Um aplicativo moderno e inovador de previsão do tempo com design glassmorphism, backgrounds temáticos e dados meteorológicos em tempo real.

## ✨ Características

- **Design Moderno**: Interface com glassmorphism, gradientes e animações suaves
- **Backgrounds Temáticos**: Praia tropical (modo claro) e Aurora Boreal (modo escuro)
- **Dados em Tempo Real**: Integração com a API OpenWeatherMap
- **Geolocalização**: Detecção automática da localização do usuário
- **Busca por Cidade**: Pesquise o clima de qualquer cidade do mundo
- **Previsão Completa**: Clima atual, previsão por hora e próximos 5 dias
- **Tema Escuro/Claro**: Alternância entre temas com backgrounds únicos
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Animações**: Transições suaves e efeitos visuais modernos
- **Nome da Cidade Destacado**: Gradiente animado com efeito glow

## 🚀 Como Usar

### 1. Obter API Key

1. Acesse [OpenWeatherMap](https://openweathermap.org/api)
2. Crie uma conta gratuita
3. Gere sua API key
4. Substitua `SUA_API_KEY_AQUI` no arquivo `script.js` pela sua chave

### 2. Executar o Aplicativo

1. Abra o arquivo `index.html` no seu navegador
2. Permita o acesso à localização quando solicitado
3. Ou digite o nome de uma cidade na barra de pesquisa

## 🎨 Funcionalidades

### Interface Principal
- **Card Principal**: Exibe temperatura atual, descrição do clima e sensação térmica
- **Nome da Cidade**: Destacado com gradiente animado e efeito glow
- **Detalhes**: Visibilidade, umidade, velocidade do vento e pressão atmosférica
- **Ícones Animados**: Ícones do clima com animações sutis

### Backgrounds Temáticos
- **Modo Claro**: Praia tropical com águas cristalinas
- **Modo Escuro**: Aurora boreal mágica com tons verdes e azuis
- **Glassmorphism**: Cards transparentes com blur avançado

### Previsões
- **Por Hora**: Próximas 8 horas com temperatura e ícones
- **5 Dias**: Previsão estendida com temperaturas máximas e mínimas

### Controles
- **Busca**: Digite o nome da cidade e pressione Enter ou clique em "Buscar"
- **Localização**: Clique no botão de localização para usar GPS
- **Tema**: Alterne entre praia (claro) e aurora boreal (escuro)

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **CSS3**: 
  - Flexbox e Grid Layout
  - Animações e transições CSS
  - Variáveis CSS para temas
  - Glassmorphism e gradientes
  - Media queries para responsividade
- **JavaScript ES6+**:
  - Async/Await para APIs
  - Geolocation API
  - Local Storage para persistência
  - Manipulação do DOM moderna

## 📱 Responsividade

O aplicativo é totalmente responsivo e se adapta a:
- **Desktop**: Layout completo com todas as funcionalidades
- **Tablet**: Interface otimizada para telas médias
- **Mobile**: Design compacto e touch-friendly

## 🎯 Funcionalidades Avançadas

### Geolocalização Automática
- Detecta automaticamente a localização do usuário
- Tratamento de erros de permissão e disponibilidade
- Fallback para busca manual

### Persistência de Dados
- Tema escolhido salvo no localStorage
- Preferências do usuário mantidas entre sessões

### Tratamento de Erros
- Mensagens de erro amigáveis
- Fallback para dados de demonstração
- Validação de entrada do usuário

## 🌟 Design System

### Cores
- **Gradientes**: Azul para roxo (modo claro), escuro para azul (modo escuro)
- **Glassmorphism**: Fundos translúcidos com blur
- **Acentos**: Azul vibrante para elementos interativos

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700
- **Hierarquia**: Tamanhos responsivos e bem definidos

### Animações
- **Entrada**: Elementos aparecem com slide e fade
- **Hover**: Transformações suaves nos cards
- **Loading**: Spinner animado durante carregamento
- **Transições**: Mudanças de estado suaves

## 📊 API Integration

### OpenWeatherMap API
- **Current Weather**: `/weather` endpoint
- **5-Day Forecast**: `/forecast` endpoint
- **Unidades**: Métricas (Celsius, km/h, etc.)
- **Idioma**: Português brasileiro

### Dados Exibidos
- Temperatura atual e sensação térmica
- Descrição do clima
- Umidade, pressão, visibilidade
- Velocidade e direção do vento
- Previsão horária (24h)
- Previsão de 5 dias

## 🔧 Configuração Avançada

### Personalização de Temas
Edite as variáveis CSS em `:root` para personalizar cores:

```css
:root {
    --primary-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --accent-color: #4facfe;
    /* ... outras variáveis */
}
```

### Modificar Unidades
No `script.js`, altere o parâmetro `units` nas chamadas da API:
- `metric`: Celsius, m/s
- `imperial`: Fahrenheit, mph
- `standard`: Kelvin, m/s

## 🚀 Deploy

### Hospedagem Estática
O aplicativo pode ser hospedado em qualquer serviço de hospedagem estática:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

### HTTPS Obrigatório
Para funcionar corretamente (geolocalização), o app deve ser servido via HTTPS.

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests
- Compartilhar feedback

---


