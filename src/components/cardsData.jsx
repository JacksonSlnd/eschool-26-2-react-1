export const initialCards = [
    { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
    { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
    { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка её вещества весит миллиарды тонн.' },
    { id: 4, title: 'Сатурн', description: 'Кольца состоят в основном из льда и обломков пород.' },
    { id: 5, title: 'Венера', description: 'Самая горячая планета из-за плотного парникового эффекта.' },
    { id: 6, title: 'Чёрная дыра', description: 'Гравитация настолько сильна, что не выпускает даже свет.' },
    { id: 7, title: 'Марс', description: 'На нём находится самый высокий вулкан Солнечной системы - Олимп.' },
    { id: 8, title: 'Туманность Андромеды', description: 'Ближайшая к Млечному Пути крупная спиральная галактика.' },
];

export const filterCards = (cards, query) => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return cards;

    return cards.filter(
        (card) =>
            card.title.toLowerCase().includes(normalized) ||
            card.description.toLowerCase().includes(normalized)
    );
};