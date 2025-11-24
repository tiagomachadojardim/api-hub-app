import { useNews } from '@hooks/useNews';
import { LoadingSpinner } from '@components/common/LoadingSpinner';
import { ErrorMessage } from '@components/common/ErrorMessage';
import { Card } from '@components/common/Card';
import './News.css';

export const News = () => {
  const { data, loading, error, refetch } = useNews();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  return (
    <div className="news-page">
      <h1 className="page-heading">📰 Últimas Notícias</h1>
      <div className="news-list">
        {data.map((article, index) => (
          <Card key={index} className="news-card">
            {article.urlToImage && (
              <img src={article.urlToImage} alt={article.title} className="news-image" />
            )}
            <h3 className="news-title">{article.title}</h3>
            <p className="news-description">{article.description}</p>
            <div className="news-footer">
              <span className="news-source">{article.source.name}</span>
              <a href={article.url} target="_blank" rel="noopener noreferrer" className="news-link">
                Ler mais →
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
