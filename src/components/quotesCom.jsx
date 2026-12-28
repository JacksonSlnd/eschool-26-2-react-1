import { useEffect, useState } from 'react';
import CategorySelect from './categorySelectCom';
import QuoteCard from './quoteCardCom';

const Quotes = () => {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('loading'); 
    const [errorMessage, setErrorMessage] = useState('');
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
    const controller = new AbortController();

    const loadQuote = async () => {
        setStatus('loading');
        setErrorMessage('');

        const endpoint =
        requestId === 0
            ? '/api/quoteoftheday'
            : category
            ? `/api/randomquotes?categories=${encodeURIComponent(category)}`
            : '/api/randomquotes';

        try {
            const response = await fetch(endpoint, { signal: controller.signal });
            if (!response.ok) {
                throw new Error(`Ошибка загрузки цитаты (HTTP ${response.status})`);
            }

            const data = await response.json();
            const firstQuote = Array.isArray(data) ? data[0] : data;

            if (!firstQuote) {
                throw new Error('API вернул пустой список цитат');
            }

            setQuote(firstQuote);
            setStatus('ready');
        } catch (err) {
            if (err.name === 'AbortError') return;
            setErrorMessage(err.message || 'Не удалось загрузить цитату');
            setStatus('error');
        }
    };

    loadQuote();

    return () => controller.abort();
    }, [category, requestId]);

    const handleCategoryChange = (nextCategory) => {
        setCategory(nextCategory);
        setRequestId((id) => (id === 0 ? 1 : id));
    };

    const handleRandomQuote = () => {
        setCategory('');
        setRequestId((id) => id + 1);
    };

    const handleRetry = () => {
        setRequestId((id) => id + 1);
    };

    return (
        <section className="quotes">
            <h3>Цитаты</h3>

            <div className="quotes-controls">
                <CategorySelect value={category} onChangeProp={handleCategoryChange} />

                <button type="button" onClick={handleRandomQuote}>
                    Получить случайную цитату
                </button>
            </div>

            {status === 'loading' && <p>Загрузка...</p>}

            {status === 'error' && (
                <div>
                    <p>{errorMessage}</p>
                    <button type="button" onClick={handleRetry}>
                    Повторить
                    </button>
                </div>
            )}

            {status === 'ready' && <QuoteCard quote={quote} />}
        </section>
    );
};

export default Quotes;