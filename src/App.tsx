import React, { ReactElement } from 'react';
import './App.css';
import './assets/styles/css/style.css';
import './assets/styles/css/landing.css';

function App() {
  return (
    <div className="App">
      <LandingPage/>
    </div>
  );
}

const Nav = ():ReactElement =>{
  return(
    <nav>
      <ul>
        <li>Accueil</li>
        <li>Réalisation</li>
        <li>Prestations</li>
        <li>Contact</li>
      </ul>
    </nav>
  )
}

const Logo = ():ReactElement =>{
  return(
    <img src="logo.jpg" alt="" className='logo' />
  )
}

const Banner = ():ReactElement =>{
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

const LandingPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <Hero/>
      <Footer/>
    </>
  )
}
const Hero = ():ReactElement => {
  return (
    <main className='landing'>
      <section className='description'>
        <h1>L'Atelier déco d'Alice</h1>
        <p>Spécialisée dans la décoration d’intérieur, je vous accompagne dans tous vos projets d’aménagement sur le dunkerquois mais également à distance partout ailleurs.</p>
        <button>Obtenir un devis</button>
      </section>
      <section className='photos'>
        <img src="a" alt="Photo précédente" className='arrow left' />
        <img src="a" alt="Photo suivante" className='arrow right' />
        <img src="images/c1.jpg" alt="hey" />
        <img src="images/c2.jpg" alt="hey" />
        <img src="images/c3.jpg" alt="hey" />
      </section>
    </main>
  )
}

const AboutPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <main>
        <div className="creatrice">
          <img src="photo" alt="" />
          <div className="portrait"></div>
        </div>
        <div className="story">
          <p>BLabla BLA</p>
        </div>
      </main>
    </>
  )
}

const GalleryPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <main className='gridPhoto'></main> 
    </>
  )
}

const notFoundPage = ():ReactElement => {
  return(
  <>
    <Banner/>
    <main>
      <p>Oops ! Page Introuvable</p>
    </main>
  </>)
}

const ContactPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <main className='socials'></main>  
    </>
  )
}

const LegalPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <main className='legalInfos'></main>
    </>
  )
}

export default App;
