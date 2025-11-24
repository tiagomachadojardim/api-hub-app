# 🚀 API Hub App

> **Um hub completo de APIs públicas desenvolvido com React + TypeScript + Vite**

Aplicação moderna que integra múltiplas APIs públicas em uma interface unificada, com navegação intuitiva, tema claro/escuro, design responsivo e modal flutuante para detalhes.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Demo](#-demo)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Instalação](#-instalação)
- [Configuração de APIs](#-configuração-de-apis)
- [Como Usar](#-como-usar)
- [Telas Disponíveis](#-telas-disponíveis)
- [Arquitetura](#-arquitetura)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

---

## ✨ Funcionalidades

- 🌐 **8 Integrações de APIs Públicas**
- 🎨 **Tema Claro/Escuro** com persistência no localStorage
- 📱 **Design Responsivo** mobile-first
- 🧭 **Navegação Limpa** com React Router
- 🎯 **TypeScript** para type safety
- 🔄 **Loading e Error States** em todas as telas
- 💫 **Modal Flutuante** para detalhes (Shows e Pokémon)
- 🎨 **UI Moderna** com animações e transições suaves
- 🎬 **GIF Animado** na navbar
- ⚡ **Vite** para build ultra-rápido
- 🔍 **Busca e Paginação** inteligentes

---

## 🎬 Demo

### 📺 TV Shows
- Grid de cards com imagens e informações
- Modal flutuante com detalhes completos
- Temporadas e episódios organizados
- Elenco com fotos
- Sistema de busca e filtro por gênero

### 🎮 Pokémon
- Grid compacto de Pokémon
- Modal com artwork oficial
- Tipos com cores específicas
- Estatísticas com barras visuais
- Sprites normais e shiny

---

## 📁 Estrutura do Projeto

```
api-hub-app/
├── src/
│   ├── components/common/        # Componentes reutilizáveis
│   │   ├── Card.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx      # Gerenciamento de tema
│   ├── hooks/                    # Custom hooks
│   │   └── useTheme.ts
│   ├── layout/
│   │   ├── SimpleLayout.tsx      # Layout principal
│   │   └── SimpleLayout.css
│   ├── pages/                    # Telas da aplicação
│   │   ├── Home.tsx              # Página inicial
│   │   ├── Weather.tsx           # Clima (Open-Meteo)
│   │   ├── Crypto.tsx            # Criptomoedas (CoinGecko)
│   │   ├── Pokemon.tsx           # Pokédex (PokeAPI)
│   │   ├── Shows.tsx             # TV Shows (TVMaze)
│   │   ├── News.tsx              # Notícias (NewsAPI)
│   │   ├── Currency.tsx          # Conversor (ExchangeRate)
│   │   ├── Books.tsx             # Livros (OpenLibrary)
│   │   └── Fun.tsx               # Diversão (JokeAPI)
│   ├── services/                 # Camada de API
│   │   ├── weatherService.ts
│   │   ├── cryptoService.ts
│   │   ├── pokemonService.ts
│   │   ├── movieService.ts
│   │   ├── newsService.ts
│   │   ├── currencyService.ts
│   │   ├── bookService.ts
│   │   └── funService.ts
│   ├── models/
│   │   └── index.ts              # Tipos TypeScript
│   ├── utils/
│   │   └── api.ts                # Configuração Axios
│   ├── styles/
│   │   └── page-styles.css       # Estilos globais das APIs
│   ├── App.tsx                   # Rotas principais
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Estilos globais
├── package.json
├── tsconfig.app.json             # Config TypeScript (com aliases)
├── vite.config.ts                # Config Vite (com aliases)
└── README.md
```

---

## 🛠️ Tecnologias Utilizadas

### Core
- **React 19.2.0** - Biblioteca UI
- **TypeScript 5.9** - Tipagem estática
- **Vite 7.2** - Build tool ultra-rápido

### Roteamento & Estado
- **React Router DOM 7.1** - Navegação SPA
- **Context API** - Gerenciamento de tema

### HTTP & APIs
- **Axios 1.7** - Cliente HTTP
- **8 APIs públicas gratuitas**

### UI/UX
- **React Icons 5.4** - Ícones
- **CSS puro** - Estilos responsivos com animações

---

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/api-hub-app.git
cd api-hub-app
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as API Keys (opcional)
Edite os arquivos em `src/services/` e adicione suas chaves:
```typescript
// src/services/newsService.ts
const NEWS_API_KEY = 'sua-chave-aqui';
```

### 4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

A aplicação estará em `http://localhost:3000` ✅

### 5. Build para produção
```bash
npm run build
npm run preview  # Testar build
```

---

## 🔑 Configuração de APIs

### APIs que **NÃO** requerem chave (funcionam imediatamente):
- ✅ Open-Meteo (Clima)
- ✅ CoinGecko (Criptomoedas)
- ✅ PokeAPI (Pokémon)
- ✅ TVMaze (TV Shows)
- ✅ ExchangeRate API (Moedas)
- ✅ OpenLibrary (Livros)
- ✅ JokeAPI (Piadas)

### APIs que requerem chave gratuita:

#### **NewsAPI** (Notícias)
1. Acesse: https://newsapi.org/
2. Registre-se e obtenha sua API Key
3. Edite `src/services/newsService.ts`:
```typescript
const NEWS_API_KEY = 'SUA_CHAVE_AQUI';
```

---

## 📖 Como Usar

### Navegação
- 🏠 Página inicial com links para todas as APIs
- 🎯 Navegação via navbar com título da página atual
- 🌙 Botão de tema no canto superior direito
- ← Botão voltar para navegação rápida

### Funcionalidades por Tela

#### ☁️ Clima
- Selecione uma cidade brasileira
- Visualize temperatura atual, sensação térmica
- Veja umidade, velocidade do vento
- Dados em tempo real

#### 💰 Criptomoedas
- Top criptomoedas por market cap
- Preço atual em USD
- Variação nas últimas 24h
- Volume de trading

#### 🎮 Pokémon
- Grid compacto com todos os Pokémon
- **Clique em um card** para abrir modal com:
  - Artwork oficial de alta qualidade
  - Tipos com cores específicas
  - Altura, peso e experiência base
  - Habilidades
  - Estatísticas com barras coloridas
  - Sprites (normal, back, shiny)
- Sistema de paginação
- Busca por nome ou ID

#### 📺 TV Shows
- Grid de séries populares
- **Clique em um card** para abrir modal com:
  - Poster em alta resolução
  - Sinopse completa
  - Informações (rede, status, estreia)
  - Resumo de temporadas e episódios
  - Elenco principal com fotos
- Busca por nome
- Filtro por gênero
- Sistema de paginação

#### 📰 Notícias
- Principais notícias em tempo real
- Imagens, título e descrição
- Link para artigo completo
- Fonte e data de publicação

#### 💱 Conversor de Moedas
- Selecione moedas de origem e destino
- Digite o valor para conversão
- Taxa de câmbio em tempo real
- Suporte a múltiplas moedas

#### 📚 Livros
- Busca por título, autor ou ISBN
- Capas dos livros
- Informações de autores
- Ano de publicação

#### 😄 Diversão
- Piadas aleatórias em inglês
- Sugestões de atividades aleatórias
- Ideal para quebrar o gelo!

---

## 🎯 Telas Disponíveis

| Rota | Tela | API | Grátis? | Destaque |
|------|------|-----|---------|----------|
| `/` | Home | - | - | Landing page |
| `/weather` | Clima | Open-Meteo | ✅ | Tempo real |
| `/crypto` | Criptomoedas | CoinGecko | ✅ | Market cap |
| `/pokemon` | Pokémon | PokeAPI | ✅ | Modal + Stats |
| `/shows` | TV Shows | TVMaze | ✅ | Modal + Seasons |
| `/news` | Notícias | NewsAPI | 🔑 | Headlines |
| `/currency` | Conversor | ExchangeRate | ✅ | Taxas live |
| `/books` | Livros | OpenLibrary | ✅ | Busca |
| `/fun` | Diversão | JokeAPI | ✅ | Random |

🔑 = Requer API Key gratuita

---

## 🏗️ Arquitetura

### Padrões Implementados

#### 1. **Service Layer**
Encapsula todas as chamadas de API:
```typescript
// src/services/pokemonService.ts
export const pokemonService = {
  async getPokemonList(limit: number, offset: number) {
    const response = await pokeApi.get('/pokemon', { params: { limit, offset } });
    return response.data;
  },
  async getPokemonByName(name: string) {
    const response = await pokeApi.get(`/pokemon/${name}`);
    return response.data;
  }
};
```

#### 2. **TypeScript Types**
Tipagem forte em toda aplicação:
```typescript
// src/models/index.ts
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonType[];
  stats: PokemonStat[];
}
```

#### 3. **Componentes Reutilizáveis**
- `<Card />` - Container padrão com sombras
- `<LoadingSpinner />` - Animação de carregamento
- `<ErrorMessage />` - Exibição amigável de erros

#### 4. **Context API para Tema**
```typescript
const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
// Persiste no localStorage
```

#### 5. **Modal Pattern**
Sistema de modal com:
- Overlay escuro com blur
- Bloqueio de scroll do body
- Animações de entrada/saída
- Fechar ao clicar fora ou no X
- Scroll interno no conteúdo

### Path Aliases
Importações limpas configuradas:
```typescript
import { Card } from '@components/common/Card';
import { pokemonService } from '@services/pokemonService';
import type { Pokemon } from '@models/index';
```

---

## 🎨 Sistema de Tema

### Implementação
- **Context API** para estado global do tema
- **localStorage** para persistência entre sessões
- **CSS Variables** para cores dinâmicas
- Classes `.dark` aplicadas no documentElement

### Variáveis CSS
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f9fafb;
  --card-bg: #ffffff;
  --text-color: #111827;
  --border-color: #e5e7eb;
}

.dark {
  --bg-primary: #1f2937;
  --bg-secondary: #111827;
  --card-bg: #1f2937;
  --text-color: #f9fafb;
  --border-color: #374151;
}
```

---

## 📝 Scripts Disponíveis

```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run preview    # Preview do build
npm run lint       # ESLint
```

---

## 🎓 O que este projeto ensina

✅ Integração com múltiplas APIs REST  
✅ TypeScript para type safety completo  
✅ React Router v7 para SPA  
✅ Service Layer para separação de responsabilidades  
✅ Context API para estado global  
✅ Modal flutuante com UX moderna  
✅ Loading states e error handling  
✅ Tema persistente (light/dark)  
✅ Design responsivo mobile-first  
✅ Path aliases para imports limpos  
✅ Animações e transições CSS  
✅ Componentização e reutilização  

---

## 🚀 Próximas Melhorias

Sugestões de features para contribuidores:

- [ ] Adicionar mais APIs (GitHub, Spotify, Weather Forecast)
- [ ] Sistema de favoritos com localStorage
- [ ] Gráficos com Chart.js (crypto histórico)
- [ ] Testes unitários com Vitest
- [ ] Testes E2E com Playwright
- [ ] PWA (Progressive Web App)
- [ ] Internacionalização (i18n)
- [ ] Dark mode com preferência do sistema
- [ ] Infinite scroll em algumas listas
- [ ] Cache de requisições

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### Guidelines
- Siga os padrões de código existentes
- Mantenha a tipagem TypeScript
- Adicione comentários em código complexo
- Teste suas mudanças antes de enviar

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

Desenvolvido por **[Seu Nome]**

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Nome](https://linkedin.com/in/seu-perfil)

---

## 🙏 Agradecimentos

APIs utilizadas:
- [Open-Meteo](https://open-meteo.com/) - Dados meteorológicos
- [CoinGecko](https://www.coingecko.com/) - Preços de criptomoedas
- [PokeAPI](https://pokeapi.co/) - Dados de Pokémon
- [TVMaze](https://www.tvmaze.com/) - Informações de séries
- [NewsAPI](https://newsapi.org/) - Agregador de notícias
- [ExchangeRate-API](https://www.exchangerate-api.com/) - Taxas de câmbio
- [OpenLibrary](https://openlibrary.org/) - Dados de livros
- [JokeAPI](https://jokeapi.dev/) - Piadas aleatórias

---

**Desenvolvido com ❤️ usando React + TypeScript + Vite**

⭐ Se este projeto foi útil, deixe uma estrela no GitHub!

---

## 📁 Estrutura do Projeto

```
api-hub-app/
├── src/
│   ├── components/common/        # Componentes reutilizáveis
│   │   ├── Card.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── contexts/
│   │   └── ThemeContext.tsx      # Gerenciamento de tema
│   ├── hooks/                    # Custom hooks
│   │   ├── useCrypto.ts
│   │   ├── useCurrency.ts
│   │   ├── useMovies.ts
│   │   ├── useNews.ts
│   │   ├── usePokemon.ts
│   │   └── useWeather.ts
│   ├── layout/
│   │   └── MainLayout.tsx        # Layout com sidebar
│   ├── pages/                    # Telas da aplicação
│   │   ├── Home.tsx              # (/):Página inicial
│   │   ├── Weather.tsx           # (/weather) Open-Meteo API
│   │   ├── Crypto.tsx            # (/crypto) CoinGecko API
│   │   ├── Pokemon.tsx           # (/pokemon) PokeAPI
│   │   ├── Movies.tsx            # (/movies) TMDB API
│   │   ├── News.tsx              # (/news) NewsAPI
│   │   ├── Currency.tsx          # (/currency) ExchangeRate API
│   │   ├── Books.tsx             # (/books) OpenLibrary API
│   │   └── Fun.tsx               # (/fun) JokeAPI + BoredAPI
│   ├── services/                 # Camada de API
│   │   ├── weatherService.ts
│   │   ├── cryptoService.ts
│   │   ├── pokemonService.ts
│   │   ├── movieService.ts
│   │   ├── newsService.ts
│   │   ├── currencyService.ts
│   │   ├── bookService.ts
│   │   └── funService.ts
│   ├── types/
│   │   └── index.ts              # Tipos TypeScript
│   ├── utils/
│   │   └── api.ts                # Axios config
│   ├── App.tsx                   # Rotas principais
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Estilos globais
├── package.json
├── tsconfig.app.json             # Config TypeScript (com aliases)
├── vite.config.ts                # Config Vite (com aliases)
└── README.md
```

---

## 🛠️ Tecnologias Utilizadas

### Core
- **React 19.2.0** - Biblioteca UI
- **TypeScript 5.9** - Tipagem estática
- **Vite 7.2** - Build tool ultra-rápido

### Roteamento & Estado
- **React Router DOM 7.1** - Navegação SPA
- **Context API** - Gerenciamento de tema

### HTTP & APIs
- **Axios 1.7** - Cliente HTTP
- **8 APIs públicas gratuitas**

### UI/UX
- **React Icons 5.4** - Ícones
- **CSS puro** - Estilos responsivos

---

## 🚀 Instalação

### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd api-hub-app
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

A aplicação estará em `http://localhost:3000` ✅

### 4. Build para produção
```bash
npm run build
npm run preview  # Testar build
```

---

## 🔑 Configuração de APIs

⚠️ **Algumas APIs requerem chaves gratuitas**

### 1. **TMDB API** (Filmes)
1. Acesse: https://www.themoviedb.org/settings/api
2. Crie uma conta e obtenha sua API Key
3. Edite `src/services/movieService.ts`:
```typescript
const TMDB_API_KEY = 'SUA_CHAVE_AQUI';
```

### 2. **NewsAPI** (Notícias)
1. Acesse: https://newsapi.org/
2. Registre-se e obtenha sua API Key
3. Edite `src/services/newsService.ts`:
```typescript
const NEWS_API_KEY = 'SUA_CHAVE_AQUI';
```

### ✅ APIs que **NÃO** requerem chave:
- Open-Meteo (Clima)
- CoinGecko (Criptomoedas)
- PokeAPI (Pokémon)
- ExchangeRate API (Moedas)
- OpenLibrary (Livros)
- JokeAPI (Piadas)
- BoredAPI (Atividades)

---

## 📖 Como Usar

### Navegação
- 🖱️ Use o **menu lateral** (sidebar) para navegar
- 📱 No **mobile**, clique no ícone ☰ para abrir o menu
- 🌙 Clique no ícone de sol/lua para alternar tema

### Funcionalidades por Tela

#### ☁️ Clima
- Selecione uma cidade brasileira
- Veja temperatura, umidade, vento

#### 💰 Criptomoedas
- Top 15 criptos por market cap
- Preço, variação 24h, volume

#### 🎮 Pokémon
- Clique em um Pokémon da lista
- Veja stats, tipos, altura, peso

#### 🎬 Filmes
- Filmes populares do momento
- Sinopse e avaliações

#### 📰 Notícias
- Principais notícias do Brasil
- Link para artigo completo

#### 💱 Conversor de Moedas
- Selecione moedas de origem/destino
- Conversão em tempo real

#### 📚 Livros
- Busca por título
- Capas, autores, ano

#### 😄 Diversão
- Piadas aleatórias
- Sugestões de atividades

---

## 🎯 Telas Disponíveis

| Rota | Tela | API | Grátis? |
|------|------|-----|---------|
| `/` | Home | - | - |
| `/weather` | Clima | Open-Meteo | ✅ |
| `/crypto` | Criptomoedas | CoinGecko | ✅ |
| `/pokemon` | Pokémon | PokeAPI | ✅ |
| `/movies` | Filmes | TMDB | 🔑 |
| `/news` | Notícias | NewsAPI | 🔑 |
| `/currency` | Conversor | ExchangeRate | ✅ |
| `/books` | Livros | OpenLibrary | ✅ |
| `/fun` | Diversão | Joke + Bored | ✅ |

🔑 = Requer API Key gratuita

---

## 🏗️ Arquitetura

### Padrões Implementados

#### 1. **Service Layer**
Encapsula chamadas de API:
```typescript
// src/services/cryptoService.ts
export const cryptoService = {
  async getTopCryptos(limit: number): Promise<CryptoData[]> {
    const response = await cryptoApi.get('/coins/markets', { params: {...} });
    return response.data;
  }
};
```

#### 2. **Custom Hooks**
Gerenciam fetching + estados:
```typescript
// src/hooks/useCrypto.ts
export const useCrypto = (limit: number) => {
  const [data, setData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    fetchCryptos();
  }, [limit]);
  
  return { data, loading, error, refetch };
};
```

#### 3. **TypeScript Types**
Todos os dados tipados:
```typescript
// src/types/index.ts
export interface CryptoData {
  id: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
}
```

#### 4. **Componentes Reutilizáveis**
- `<Card />` - Container padrão
- `<LoadingSpinner />` - Estado de loading
- `<ErrorMessage />` - Exibição de erros

#### 5. **Context API para Tema**
```typescript
const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
```

### Path Aliases
Importações limpas (configurado em `vite.config.ts` e `tsconfig.app.json`):
```typescript
import { Card } from '@components/common/Card';
import { useCrypto } from '@hooks/useCrypto';
import { cryptoService } from '@services/cryptoService';
```

---

## 🎨 Sistema de Tema

Implementação:
- **Context API** para estado global
- **localStorage** para persistência
- **CSS classes** (`.dark`) para styling
- `document.documentElement.classList` para aplicação

---

## 📝 Scripts

```bash
npm run dev        # Dev server (http://localhost:3000)
npm run build      # Build de produção
npm run preview    # Preview do build
npm run lint       # ESLint
```

---

## 🎓 O que este projeto ensina

✅ Integração com múltiplas APIs REST  
✅ TypeScript para type safety  
✅ React Router para SPA  
✅ Custom Hooks para lógica reutilizável  
✅ Context API para estado global  
✅ Separação de responsabilidades (services/hooks/pages)  
✅ Loading e error states  
✅ Tema persistente  
✅ Design responsivo  

---

## 🚀 Próximas Melhorias

- [ ] Mais APIs (GitHub, Spotify, etc.)
- [ ] Busca global
- [ ] Favoritos com localStorage
- [ ] Gráficos com Chart.js
- [ ] Testes (Vitest)
- [ ] PWA
- [ ] i18n

---

## 📄 Licença

MIT License - Código aberto e livre para uso

---

**Desenvolvido com ❤️ usando React + TypeScript + Vite**
