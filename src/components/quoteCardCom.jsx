const QuoteCard = ({ quote }) => {
    if (!quote) return null;

    return (
        <blockquote className="quote-card">
            <p>«{quote.quote}»</p>
            <footer>— {quote.author || 'Неизвестный автор'}</footer>
        </blockquote>
    );
};

export default QuoteCard;