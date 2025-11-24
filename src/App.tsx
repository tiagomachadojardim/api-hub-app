import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@contexts/ThemeContext';
import { SimpleLayout } from '@layout/SimpleLayout';
import { Home } from '@pages/Home';
import { Weather } from '@pages/Weather';
import { Crypto } from '@pages/Crypto';
import { PokemonPage } from '@pages/Pokemon';
import { ShowsPage } from '@pages/Shows';
import { News } from '@pages/News';
import { Currency } from '@pages/Currency';
import { Books } from '@pages/Books';
import { Fun } from '@pages/Fun';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Home standalone - sem header */}
          <Route path="/" element={<Home />} />
          
          {/* Outras rotas com header simples (sem sidebar) */}
          <Route element={<SimpleLayout />}>
            <Route path="weather" element={<Weather />} />
            <Route path="crypto" element={<Crypto />} />
            <Route path="pokemon" element={<PokemonPage />} />
            <Route path="shows" element={<ShowsPage />} />
            <Route path="news" element={<News />} />
            <Route path="currency" element={<Currency />} />
            <Route path="books" element={<Books />} />
            <Route path="fun" element={<Fun />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
