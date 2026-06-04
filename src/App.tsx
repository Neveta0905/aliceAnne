import React, { ReactElement } from 'react';
import './App.css';
import './assets/styles/css/style.css';
import './assets/styles/css/landing.css';
import { BrowserRouter,Route, Routes,NavLink } from 'react-router';

const BroswedApp = ():ReactElement => {
  return(
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  )
}

type Link = {to:string,label:string}
const links:Link[] = [
  {to:'/',label:"Accueil"},
  {to:'/album',label:"Réalisation"},
  {to:'/prestations',label:"Prestations"},
  {to:'/contact',label:"Contact"},
]
const Nav = ():ReactElement =>{
  return(
    <nav>
      <ul>
        {links.map(({label,to})=><li><NavLink to={to}>{label}</NavLink></li>)}
      </ul>
    </nav>
  )
}

const Logo = ():ReactElement =>{
  return(
    <img src={"/logo.jpg"} alt="" className='logo' />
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

const NotFoundPage = ():ReactElement => {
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
      <main className='socials'>contact</main>  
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

function App() {
  return (
    <div className="App">
      <Routes>
        <Route index element={<LandingPage/>} />
        <Route path='/apropos' element={<AboutPage/>} />
        <Route path='/contact' element={<ContactPage/>} />
        <Route path='/mentionslegales' element={<LegalPage/>} />
        <Route path='/*' element={<NotFoundPage/>} />
      </Routes>
    </div>
  );
}

export default BroswedApp;
