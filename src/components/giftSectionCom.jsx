const GiftSection = ({ isGift, giftNote, onChangeProp }) => {
  return (
    <div className="descriptionBook">
      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onChangeProp({ isGift: e.target.checked })}
        />
        Это подарок
      </label>

      {isGift && (
        <div>
          <label>
            Подпись на открытке:
            <textarea
                value={giftNote}
                onChange={(e) => onChangeProp({ giftNote: e.target.value })}
                placeholder="Например: С днём рождения!"
                rows={3}
            />
          </label>
        </div>
      )}
    </div>
  );
};

export default GiftSection;