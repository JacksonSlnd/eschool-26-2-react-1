import { useEffect, useState } from 'react';
import TimerDisplay from './timerDisplayCom';
import TimerControls from './timerControlsCom';

const STEP = 5;

const Timer=()=>{
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(()=>{
        if (!isRunning) return;

        const intervalId = setInterval(() => {
            setSeconds((s) => s + 1);
        }, 1000);

        return ()=> clearInterval(intervalId);
    }, [isRunning]);

    const handleToggle=()=>{
        setIsRunning((prev)=> !prev);
    };

    const handleBack=()=>{
        setSeconds((s)=> Math.max(0, s - STEP));
    };

    const handleForward=()=>{
        setSeconds((s)=> s + STEP);
    };

    const handleReset=()=>{
        setIsRunning(false);
        setSeconds(0);
    };

    return (
        <section className="timer">
            <h3>Таймер</h3>
            <TimerDisplay seconds={seconds} />
            <TimerControls isRunning={isRunning} onToggle={handleToggle} onBack={handleBack} onForward={handleForward} onReset={handleReset}/>
        </section>
    );
};

export default Timer;