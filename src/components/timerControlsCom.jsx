const TimerControls=({isRunning, onToggle, onBack, onForward, onReset})=>{
    return (
        <div className="timer-controls">
            <button type="button" onClick={onToggle}>
                {isRunning ? 'Стоп' : 'Старт'}
            </button>

            <button type="button" onClick={onBack}>
                −5 сек
            </button>

            <button type="button" onClick={onForward}>
                +5 сек
            </button>

            <button type="button" onClick={onReset}>
                Сброс
            </button>
        </div>
    );
};

export default TimerControls;