import Card from './cardCom';

const CardList = ({ cards }) => {
    if (cards.length === 0) {
        return <p>Ничего не найдено</p>;
    }

    return (
        <div className="card-list">
            {cards.map((card) => (
                <Card key={card.id} title={card.title} description={card.description}/>
            ))}
        </div>
    );
};

export default CardList;