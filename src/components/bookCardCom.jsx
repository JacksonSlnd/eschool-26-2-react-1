//Первая версия
/*const BookCard=({bookProp, onChangeProp,selectedIdProp,setSelectedIdProp,bookSelected})=>{
    const qty=bookSelected?.qty ?? 0

    function coverType(param){
        if(param.type==='paper'){
            return( 
                <div>
                    <p>Тип обложки у книги: {param.cover==='hard'?'Твёрдая обложка':'Мягкая обложка'}</p>
                    {["soft","hard"].map(cover=>(
                        <label key={cover}>
                            <input type="radio" value={cover} checked={bookSelected?.cover===cover} onChange={e=>onChangeProp(cover==="soft"?{cover: e.target.value}:{cover: e.target.value})}/>{cover==='hard'?'Твёрдая обложка':'Мягкая обложка'}
                        </label>
                    ))}
                </div>
            )
            
        }
        return null;
    }
    return (
        <div className="descriptionBook">
            <label>Книга &nbsp; 
                <select value={selectedIdProp ?? ''} onChange={e=>setSelectedIdProp(Number(e.target.value))}>
                    {bookProp.map(book=>(
                        <option key={book.id} value={book.id}>{book.title}</option>
                    ))}
                </select>
                <span> Автор - {bookSelected?.author}</span>
            </label>
            <br></br>
            <span>Цена книги: {bookSelected?.price} рублей</span>
            <br></br>
            <div>
                {["paper","ebook"].map((opt)=>(
                    <label key={opt}> 
                        <input type="radio" name="typeBook" value={opt} checked={bookSelected?.type===opt} onChange={e=>onChangeProp({type: e.target.value})}/>{opt==='paper'?'Бумажная книга':'Электронная книга'}
                    </label>
                ))}
            </div>
            <div>
                <p>Количество экземпляров в заказе: {bookSelected?.qty}</p>
                <button onClick={()=>onChangeProp({qty: (bookSelected?.qty ?? 0)+1})}>Добавить экземпляр</button>
                <button onClick={()=>onChangeProp({qty: qty-1})} disabled={qty<=0}>Убрать экземпляр</button>
            </div>
            {coverType(bookSelected)}

            
            
        </div>
    );
}

export default BookCard;*/

const BookCard =({book, onChangeProp}) => {
    const qty = book.qty ?? 0;
    const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
    const unitPrice = book.price + coverExtra;

    const handleTypeChange = (nextType) => {
        if (nextType === 'ebook') {onChangeProp({ type: 'ebook' });
            return;
        }
        onChangeProp({ type: 'paper', cover: book.cover ?? 'soft' });
    };

    return (
        <article className="book-card">
            <h3>{book.title}</h3>
            <p>Автор: {book.author}</p>
            <p>Базовая цена: {book.price} руб. (за экз.: {unitPrice} руб.)</p>

            <div>
                {['paper', 'ebook'].map((type) => (
                    <label key={type}>
                        <input
                            type="radio"
                            name={`type-${book.id}`}
                            value={type}
                            checked={book.type === type}
                            onChange={() => handleTypeChange(type)}
                        />
                        {type === 'paper' ? 'Бумажная' : 'Электронная'}
                    </label>
                ))}
            </div>

            {book.type === 'paper' && (
                <div>
                    <span>Обложка: </span>
                    {['soft', 'hard'].map((cover) => (
                        <label key={cover}>
                            <input type="radio" name={`cover-${book.id}`} value={cover} checked={(book.cover ?? 'soft') === cover}
                                onChange={() => onChangeProp({ cover })}
                            />
                            {cover === 'soft' ? 'Мягкая (+0 руб.)' : 'Твёрдая (+200 руб.)'}
                        </label>
                    ))}
                </div>
            )}

            <div>
            <button type="button" onClick={() => onChangeProp({ qty: Math.max(0, qty - 1) })} disabled={qty <= 0}>
                −
            </button>
            <span> {qty} </span>
            <button type="button" onClick={() => onChangeProp({ qty: qty + 1 })}>
                +
            </button>
            {qty > 0 && (
                <button type="button" onClick={() => onChangeProp({ qty: 0 })}>
                    Сбросить книгу
                </button>
            )}
            </div>
        </article>
    );
};

export default BookCard;