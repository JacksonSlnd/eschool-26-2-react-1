const OrderSummary = ({ booksCount, total }) => {
  return (
    <section>
      <h3>Итого</h3>
      <p>Количество книг: {booksCount}</p>
      <p>Сумма к оплате: {total} руб.</p>
    </section>
  );
};

export default OrderSummary;