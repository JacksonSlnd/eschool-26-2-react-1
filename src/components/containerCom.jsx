import { useEffect, useState } from 'react';

import Greeting from './greetingCom';
import NameChangeButton from './NameChangeButtonCom';

const nameList=['Иван','Максим','Никита','Егор','Артём'];

const Container = () => {

    const [name, setName] = useState(()=>nameList[Math.floor(Math.random()*nameList.length)]);
    const [mode,setMode] = useState(0);


    function changeName(){
        setName(()=>nameList[Math.floor(Math.random()*nameList.length)]);
        setMode(1);

    }

    return (
        <div className='containerName'>
            <Greeting nameProps={name} modeProp={mode}/>
            <NameChangeButton changeNameFn={changeName} />
        </div>
    );

}

export default Container;