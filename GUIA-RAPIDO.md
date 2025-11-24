# 🚀 Guia Rápido - API Hub App

## ⚡ Início Rápido (3 minutos)

### 1️⃣ Instalar Dependências
```bash
npm install
```

### 2️⃣ Iniciar Aplicação
```bash
npm run dev
```

### 3️⃣ Abrir no Navegador
```
http://localhost:3000
```

✅ **Pronto!** 6 das 8 APIs funcionam sem configuração!

---

## 🔑 Configurar APIs (Opcional)

### TMDB API (Filmes)
1. Acesse: https://www.themoviedb.org/settings/api
2. Crie conta gratuita → Obtenha API Key
3. Edite `src/services/movieService.ts`:
   ```typescript
   const TMDB_API_KEY = 'cole_sua_chave_aqui';
   ```

### NewsAPI (Notícias)
1. Acesse: https://newsapi.org/
2. Registre-se → Obtenha API Key
3. Edite `src/services/newsService.ts`:
   ```typescript
   const NEWS_API_KEY = 'cole_sua_chave_aqui';
   ```

---

## 🧭 Navegação

### Desktop
1. Use o **menu lateral esquerdo**
2. Clique nas opções para navegar

### Mobile
1. Clique no ícone **☰** (hambúrguer)
2. Selecione a tela desejada
3. Menu fecha automaticamente

### Tema
- Clique no ícone **🌙/☀️** para alternar
- Preferência salva automaticamente

---

## 📱 Telas Disponíveis

| Ícone | Tela | O que faz | Precisa chave? |
|-------|------|-----------|----------------|
| 🏠 | **Home** | Apresentação do app | ❌ |
| ☁️ | **Clima** | Temperatura de cidades brasileiras | ❌ |
| 💰 | **Criptomoedas** | Top 15 cryptos + preços | ❌ |
| 🎮 | **Pokémon** | Lista + detalhes de Pokémons | ❌ |
| 🎬 | **Filmes** | Filmes populares | ✅ TMDB |
| 📰 | **Notícias** | Manchetes do Brasil | ✅ NewsAPI |
| 💱 | **Conversor** | Troca entre moedas | ❌ |
| 📚 | **Livros** | Busca por título/autor | ❌ |
| 😄 | **Diversão** | Piadas + atividades | ❌ |

---

## 🎨 Funcionalidades

### Clima
- Dropdown com 5 cidades brasileiras
- Exibe: temperatura, umidade, vento
- Atualização em tempo real

### Criptomoedas
- 15 principais criptomoedas
- Preço em USD
- Variação 24h (verde/vermelho)
- Market cap e volume

### Pokémon
- Lista de 50 Pokémons
- Clique para ver detalhes
- Stats, tipos, altura, peso
- Imagem oficial em alta qualidade

### Filmes
- Filmes populares do momento
- Poster, título, sinopse
- Avaliação (estrelas)

### Notícias
- Últimas notícias do Brasil
- Imagem, título, descrição
- Link para ler mais

### Conversor de Moedas
- 8 moedas principais
- Conversão instantânea
- USD, EUR, BRL, JPY, etc.

### Livros
- Busca por título
- Capa do livro
- Autor e ano de publicação

### Diversão
- Botão "Gerar Piada" (inglês)
- Botão "Sugerir Atividade"
- Conteúdo aleatório a cada clique

---

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor (localhost:3000)

# Build
npm run build        # Cria build de produção
npm run preview      # Testa o build localmente

# Linting
npm run lint         # Verifica erros de código
```

---

## 📂 Onde Está Cada Coisa?

### 🔧 Configurações
- `vite.config.ts` - Aliases e config Vite
- `tsconfig.app.json` - Aliases TypeScript
- `package.json` - Dependências

### 🎨 Componentes
- `src/components/common/` - Card, Loading, Error

### 📄 Páginas
- `src/pages/` - Todas as 9 telas

### 🔌 APIs
- `src/services/` - 8 serviços de API

### 🪝 Hooks
- `src/hooks/` - 6 custom hooks

### 🎨 Layout
- `src/layout/MainLayout.tsx` - Sidebar + estrutura

### 🌐 Contextos
- `src/contexts/ThemeContext.tsx` - Tema claro/escuro

---

## 🐛 Problemas Comuns

### ❌ Erro: "Module not found"
**Solução:** Reinicie o servidor (Ctrl+C → npm run dev)

### ❌ Filmes/Notícias não carregam
**Solução:** Configure as API Keys (veja acima)

### ❌ Tema não persiste
**Solução:** Verifique se localStorage está habilitado no navegador

### ❌ Sidebar não abre no mobile
**Solução:** Limpe cache (Ctrl+Shift+R) e recarregue

---

## 💡 Dicas

✅ **Use o tema escuro** para melhor visualização  
✅ **Explore todas as telas** para ver diferentes padrões  
✅ **Veja o código** de cada página para aprender  
✅ **Customize** os estilos CSS à vontade  

---

## 📚 Aprendendo o Código

### Exemplo: Como funciona a tela de Clima

**1. Service (`weatherService.ts`):**
```typescript
export const weatherService = {
  async getWeatherByCity(city: string): Promise<WeatherData> {
    // Chama Open-Meteo API
    return data;
  }
};
```

**2. Hook (`useWeather.ts`):**
```typescript
export const useWeather = (city: string) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    weatherService.getWeatherByCity(city).then(setData);
  }, [city]);
  
  return { data, loading, error };
};
```

**3. Page (`Weather.tsx`):**
```typescript
export const Weather = () => {
  const { data, loading, error } = useWeather(selectedCity);
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;
  
  return <Card>{/* Exibe dados */}</Card>;
};
```

**Este padrão se repete em TODAS as telas!** 🎯

---

## 🚀 Expandindo o Projeto

### Adicionar Nova API

**1. Criar service:**
```typescript
// src/services/minhaApiService.ts
export const minhaApiService = {
  async buscarDados() {
    // implementação
  }
};
```

**2. Criar hook:**
```typescript
// src/hooks/useMinhaApi.ts
export const useMinhaApi = () => {
  // implementação com useState/useEffect
};
```

**3. Criar página:**
```typescript
// src/pages/MinhaApi.tsx
export const MinhaApi = () => {
  const { data, loading, error } = useMinhaApi();
  // render
};
```

**4. Adicionar rota:**
```typescript
// src/App.tsx
<Route path="/minha-api" element={<MinhaApi />} />
```

**5. Adicionar no menu:**
```typescript
// src/layout/MainLayout.tsx
{ path: '/minha-api', label: 'Minha API', icon: <FiStar /> }
```

---

## 📖 Recursos de Aprendizado

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vite.dev/guide/)
- [React Router](https://reactrouter.com/)
- [Axios Docs](https://axios-http.com/docs/intro)

---

## 💬 Feedback

Encontrou um bug? Tem sugestão?
- Abra uma issue no GitHub
- Envie um PR com melhorias

---

**Divirta-se explorando o projeto! 🎉**
