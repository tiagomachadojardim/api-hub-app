import { useState } from 'react';
import { bookService } from '@services/bookService';
import type { Book } from '@models/index';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './Books.css';

export const Books = () => {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const results = await bookService.searchBooks(query);
      setBooks(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar livros');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="books-page">
      <h1 className="page-heading">📚 Busca de Livros</h1>

      <div className="search-container">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Digite o nome de um livro..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          Buscar
        </button>
      </div>

      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} />}

      <div className="books-grid">
        {books.map((book) => (
          <Card key={book.key} className="book-card">
            {book.cover_i && (
              <img
                src={bookService.getCoverUrl(book.cover_i)}
                alt={book.title}
                className="book-cover"
              />
            )}
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">
              {book.author_name?.join(', ') || 'Autor desconhecido'}
            </p>
            {book.first_publish_year && (
              <span className="book-year">📅 {book.first_publish_year}</span>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
