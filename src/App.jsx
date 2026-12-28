import { useState } from 'react'
import Header from './components/headerCom.jsx'
import Container from './components/containerCom.jsx'
import BookOrder from './components/bookOrderCom.jsx'
import CardsControlled from './components/cardsControlledCom.jsx';
import CardsUncontrolled from './components/cardsUncontrolledCom.jsx';
import Timer from './components/timerCom.jsx';
import Quotes from './components/quotesCom.jsx'


import './App.css'

function App() {
  

  return (
    <div className='mainDiv'>
      <h1>Задание 1</h1>
      <Header />
      <Container />
      <h1>Задание 2</h1>
      <BookOrder />
      <h1>Задание 3</h1>
      <CardsControlled />
      <CardsUncontrolled />
      <h1>Задание 4</h1>      
      <Timer />
      <h1>Задание 5</h1>
      <Quotes />
    </div>
  )
}

export default App
