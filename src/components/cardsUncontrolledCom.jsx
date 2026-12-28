import { useRef, useState } from 'react';
import CardList from './cardListCom';
import { filterCards, initialCards } from './cardsData';

const CardsUncontrolled = () => {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    const filteredCards = filterCards(initialCards, query);

    const handleChange = (e) => {setQuery(e.target.value)};

    const handleClear = () => {
        if (inputRef.current) {
            inputRef.current.value = '';
            inputRef.current.focus();
        }
        setQuery('');
    };

    return (
        <section>
            <h3>Карточки (неконтролируемый фильтр)</h3>

            <div>
                <input
                    ref={inputRef}
                    type="text"
                    defaultValue=""
                    onChange={handleChange}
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

export default CardsUncontrolled;