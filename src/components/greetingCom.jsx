const Greeting = ({nameProps,modeProp=0}) =>{
    if (modeProp===0){
        return <p>Привет, {nameProps}!</p>;
    }
    else if(modeProp===1){
        return <p>Привет, у тебя поменялось имя, теперь ты {nameProps}!</p>
    }
};

export default Greeting;