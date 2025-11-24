# 🚀 API Hub App

> **Um hub completo de APIs públicas desenvolvido com React + TypeScript + Vite**

Aplicação moderna que integra múltiplas APIs públicas em uma interface unificada, com navegação intuitiva, tema claro/escuro e design responsivo.

---

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Instalação](#-instalação)
- [Configuração de APIs](#-configuração-de-apis)
- [Como Usar](#-como-usar)
- [Telas Disponíveis](#-telas-disponíveis)
- [Arquitetura](#-arquitetura)

---

## ✨ Funcionalidades

- 🌐 **8 Integrações de APIs Públicas**
- 🎨 **Tema Claro/Escuro** com persistência no localStorage
- 📱 **Design Responsivo** mobile-first
- 🧭 **Navegação com React Router**
- 🎯 **TypeScript** para type safety
- 🔄 **Loading e Error States** em todas as telas
- 🎨 **UI Moderna** com componentes reutilizáveis
- ⚡ **Vite** para build ultra-rápido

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
