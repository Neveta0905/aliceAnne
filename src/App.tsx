import React, { EventHandler, ReactElement, ReactEventHandler,ReactNode,ReactSVGElement } from 'react';
import './App.css';
import './assets/styles/css/style.css';
import './assets/styles/css/landing.css';
import { BrowserRouter,Route, Routes,NavLink,useNavigate } from 'react-router';


import {ReactComponent as FbLogo} from './assets/icons/fb.svg'
import {ReactComponent as InstaLogo} from './assets/icons/insta.svg'
import {ReactComponent as phone} from './assets/icons/phone.svg'
import {ReactComponent as envelope} from './assets/icons/envelope.svg'

const BroswedApp = ():ReactElement => {
  return(
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  )
}

type Link = {to:string,label:string,page:string}
const links:Link[] = [
  {to:'/',label:"Accueil",page:"landing"},
  {to:'/galerie',label:"Réalisations",page:"landing"},
  {to:'/about',label:"A propos",page:"landing"},
  {to:'/contact',label:"Contact",page:"landing"},
]
const Nav = ():ReactElement =>{
  return(
    <nav>
      <ul>
        {links.map(({label,to},index)=><li key={"link " + index}><NavLink to={to}>{label}</NavLink></li>)}
      </ul>
    </nav>
  )
}

const Logo = ():ReactElement =>{
  const nav = useNavigate()
  return(
      <img src={"/logo.jpg"} alt="L'atelier déco d'Alice" className='logo' onClick={()=>nav('/')}/>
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
  const nav:Function = useNavigate()
  return (
    <main className='landing'>
      <section className='description'>
        <h1>L'Atelier déco d'Alice</h1>
        <p>Des création bois sur-meure et à la demande.</p>
        <button onClick={()=>nav('/galerie')}>Voir la galerie</button>
      </section>
      <section className='photos'>
        <img src="images/arrow.png" alt="Photo précédente" className='arrow left' />
        <img src="images/arrow.png" alt="Photo suivante" className='arrow right' />
        <img src="images/bonheur.jpg" alt="leonie" />
        <img src="images/lapin.jpg" alt="Lapin" />
        <img src="images/oies.jpg" alt="oie" />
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

type contactProps = {link:string,icon:string|ReactNode,children:string,blank?:boolean}
const ContactMethod = ({link,icon,children,blank}:contactProps) => {
  return(
    <li>
      <a href={link} {...(blank && {target:'_blank',rel:'noopener noreferrer'})}>
        {typeof icon === "string" ? <img src={link} /> : "o"} {children}
      </a>
    </li>
  )
}
const ContactPage = ():ReactElement => {
  return(
    <>
      <Banner/>
      <main className='socials'>
        <div className="socials">
          <h1>Contactez moi</h1>
          <ul className="socials">
            <ContactMethod icon="/fb.svg" link='https://www.facebook.com/profile.php?id=61568411264780' key={"test"} >Salut</ContactMethod>
            <li><a href={"tel:+33620785024"}>06 20 78 50 24</a></li>
            <li><a href={"mailto:LatelierDecoDalice@outlook.fr"}>LatelierDecoDalice@outlook.fr</a></li>
            <li><a href='https://www.facebook.com/profile.php?id=61568411264780' target='_blank' rel="noopener noreferrer"><FbLogo/>L'atelier déco d'Alice</a></li>
            <li><a href='https://www.facebook.com/profile.php?id=61568411264780' target='_blank' rel="noopener noreferrer"><InstaLogo/>latelierdecodalice</a></li>
          </ul>  
        </div>
        <form action="">
          <input type="text" placeholder='Nom' />
          <input type="text" placeholder='adresse' />
          <input type="text" placeholder='Mail' />
          <input type="text" placeholder='telephone' />
          <input type="text" placeholder='Votre demande' />
          <input type="text" placeholder='Une image pour illuster ?' />
        </form>
      </main>  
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
        <Route path='/about' element={<AboutPage/>} />
        <Route path='/contact' element={<ContactPage/>} />
        <Route path='/galerie' element={<GalleryPage/>} />
        <Route path='/mentionslegales' element={<LegalPage/>} />
        <Route path='/*' element={<NotFoundPage/>} />
      </Routes>
    </div>
  );
}

export default BroswedApp;
