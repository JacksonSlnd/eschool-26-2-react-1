import { useState } from "react";
import BookCard from "./bookCardCom";
import DeliveryOptions from "./deliveryOptionsCom"
import GiftSection from "./giftSectionCom"
import OrderSummary from "./orderSummaryCom";

const pickup_points = ['ул. Республики, 49', 'пр. Ленина, 13','ул. Широтная, 88'];

const initialDelivery = {method: 'pickup', address: '', giftWrap: false, point: pickup_points[0]};

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const BookOrder = ()=>{
    const [books, setBooks]=useState(initialBooks);
    const [delivery, setDelivery]=useState(initialDelivery);
    const [isGift,setIsGift]=useState(false);
    const [sent,setSent]=useState(false);
    const [giftNote, setGiftNote] = useState('');

    const [selectedId, setSelectedId] = useState(books[0]?.id ?? null);

    const bookSelected=books.find(b=>b.id===selectedId);

    const handleBookChange = (bookId, patch) => {
        setBooks((prev) =>
        prev.map((book) => (book.id === bookId ? { ...book, ...patch } : book))
        );
        setSent(false);
    };

    const updateBook=(id,patch)=>{
        setBooks(prev=>prev.map(b=>(b.id===id ? {...b, ...patch} : b)));
        setSent(false);

    }

    const updateDelivery = (patch) => {
        setDelivery((prev) => {
            const next = { ...prev, ...patch };
            if (patch.method === 'pickup') {
                next.giftWrap = false;
                next.address = '';
            }
            return next;
        });
        setSent(false);
    };    

    const handleGiftChange = (patch) => {
        if ('isGift' in patch) {
            setIsGift(patch.isGift);
            if (!patch.isGift) {
            setGiftNote('');
            }
        }

        if ('giftNote' in patch) {
            setGiftNote(patch.giftNote);
        }

        setSent(false);
    };
    
    const booksCount = books.reduce((sum, b) => sum + b.qty, 0);

    const booksTotal = books.reduce((sum, b) => {
        const coverExtra = b.type === 'paper' && b.cover === 'hard' ? 200 : 0;
        return sum + (b.price + coverExtra) * b.qty;
    }, 0);

    const giftWrapCost = delivery.method === 'courier' && delivery.giftWrap ? 100 : 0;
    const total = booksTotal + giftWrapCost;

    const order = {
        books: books
        .filter((b) => b.qty > 0)
        .map(({ id, title, qty, type, cover }) => ({
            id,
            title,
            qty,
            type,
            ...(type === 'paper' ? { cover: cover ?? 'soft' } : {}),
        })),
        delivery:
        delivery.method === 'courier'
            ? {
                method: 'courier',
                address: delivery.address,
                giftWrap: delivery.giftWrap,
            }
            : {
                method: 'pickup',
                point: delivery.point,
            },
        isGift,
        ...(isGift ? { giftNote } : {}),
        booksCount,
        total,
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (booksCount === 0) return;
        setSent(true);
    };

    const handleReset = () => {
        setBooks(cloneInitialBooks());
        setDelivery(initialDelivery);
        setIsGift(false);
        setGiftNote('');
        setSent(false);
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <section>
                    {books.map((book) => (
                        <BookCard
                            key={book.id}
                            book={book}
                            onChangeProp={(patch) => handleBookChange(book.id, patch)}
                        />
                    ))}
                </section>
            
                {bookSelected.type==="paper" ? <DeliveryOptions deliveryProp={delivery} deliveryUpdate={updateDelivery} pickupPoints={pickup_points} checkboxGift={setIsGift}/> : ''}
                <GiftSection isGift={isGift} giftNote={giftNote} onChangeProp={handleGiftChange}/>
                <OrderSummary booksCount={booksCount} total={total} />

                <div>
                    <button type="submit" disabled={booksCount === 0}>
                        Оформить заказ
                    </button>
                    <button type="button" onClick={handleReset}>
                        Сбросить
                    </button>
                </div>

                {sent && (
                    <section>
                        <h4>Заказ отправлен</h4>
                        <pre>{JSON.stringify(order, null, 2)}</pre>
                    </section>
                )}
            </form>                

        </>
    );

};

export default BookOrder;