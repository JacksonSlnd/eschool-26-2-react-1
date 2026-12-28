import { useState } from 'react'
import Header from './components/headerCom.jsx'
import Container from './components/containerCom.jsx'
import BookOrder from './components/bookOrderCom.jsx'
import CardsControlled from './components/cardsControlledCom';
import CardsUncontrolled from './components/cardsUncontrolledCom';


import './App.css'

function App() {
  

  return (
    <>
      <h1>Задание 1</h1>
      <Header />
      <Container />
      <h1>Задание 2</h1>
      <BookOrder />
      <h1>Задание 3</h1>
      <CardsControlled />
      <CardsUncontrolled />      
    </>
  )
}

export default App
