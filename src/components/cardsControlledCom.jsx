import { useRef, useState } from 'react';
import CardList from './cardListCom';
import { filterCards, initialCards } from './cardsData';

const CardsControlled = () => {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    const filteredCards = filterCards(initialCards, query);

    const handleClear = () => {
        setQuery('');
        inputRef.current?.focus();
    };

    return (
        <section>
            <h3>Карточки (контролируемый фильтр)</h3>

            <div>
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Поиск по названию или описанию..."
                />
                <button type="button" onClick={handleClear}>
                    Очистить
                </button>
            </div>

            <CardList cards={filteredCards} />
        </section>
    );
};

export default CardsControlled;