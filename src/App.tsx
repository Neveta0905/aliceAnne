import React, { ReactElement } from 'react';
import logo from './logo.svg';
import './App.css';
import './assets/styles/css/style.css'

function App() {
  return (
    <div className="App">
      <p>hey salut les loosers</p>
    </div>
  );
}

const Nav = ():ReactElement =>{
  return(
    <nav>
      <ul>
        <li>Accueil</li>
        <li>Réalisation</li>
        <li>Preastations</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

const Logo = ():ReactElement =>{
  return(
    <img src="" alt="" />
  )
}

const Header = ():ReactElement =>{
  return(
    <header>
      <Logo/>
      <Nav/>
    </header>
  )
}

const Footer = ():ReactElement => {
  return(
    <footer></footer>
  )
}

const Hero = ():ReactElement => {
  return (
    <section>
      <div>
        <h1>L'Atelier déco d'Alice</h1>
        <p>Spécialisée dans la décoration d’intérieur, je vous accompagne dans tous vos projets d’aménagement sur le dunkerquois mais également à distance partout ailleurs.</p>
        <button>Obtenir un devis</button>
      </div>
      <div className='photos'>
        <img src="" alt="" />
        <img src="" alt="" />
        <img src="" alt="" />
      </div>
    </section>
  )
}

const About = ():ReactElement => {
  return(<></>)
}

const Gallery = ():ReactElement => {
  return(<></>)
}

const Story = ():ReactElement => {
  return(<></>)
}

const Socials = ():ReactElement => {
  return(<></>)
}

const Contact = ():ReactElement => {
  return(<></>)
}

const AskForm = ():ReactElement => {
  return(<></>)
}
export default App;
