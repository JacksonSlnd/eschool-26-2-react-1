const NameChangeButton=({changeNameFn})=>{
    return <button className='changeNameBtn' onClick={changeNameFn}>Сменить имя</button>;
};

export default NameChangeButton;