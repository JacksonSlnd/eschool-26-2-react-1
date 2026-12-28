const DeliveryOptions=({deliveryProp, deliveryUpdate,pickupPoints, checkboxGift})=>{

    function setPointDelivery(typeDelivery){
        if(typeDelivery?.method==='pickup'){
            return(
                <>
                    <label>Выберите пункт выдачи &nbsp;
                        <select onChange={e=>deliveryUpdate({point: e.target.value})}>        
                            {pickupPoints.map(point=>(
                                <option>{point}</option>    
                            ))}
                        </select>
                    </label>
                </>
            );
        }
        else if(typeDelivery?.method==='courier'){
            return(
                <>
                    <label>Напишите адрес доставки &nbsp;
                        <input type="text" onChange={e=>deliveryUpdate({address: e.target.value})}/>
                    </label>
                    <label>Подарочная упаковка
                        <input type="checkbox" onChange={e=>deliveryUpdate({giftWrap: e.target.checked})}/>
                    </label>
                </>
            );
        }
        return null;
    }
    return(
        <div className="descriptionBook">
            <p>Выбранная доставка: {deliveryProp?.method==='pickup'?'Самовывоз':'Курьер'}</p>
            <div>
                {["pickup","courier"].map(typeD=>(
                    <label key={typeD}>
                        <input type="radio" name="typeDelivery" value={typeD} checked={typeD===deliveryProp?.method} onChange={e=>deliveryUpdate({method: e.target.value})}/>{typeD==='pickup'?'Самовывоз':'Курьер'}
                    </label>    
                ))}
            </div>
            {setPointDelivery(deliveryProp)}


        </div>        
    );
}

export default DeliveryOptions;