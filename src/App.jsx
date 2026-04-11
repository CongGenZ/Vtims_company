// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// eslint-disable-next-line no-unused-vars
import { Outlet, useLocation } from 'react-router-dom'
import './index.css'
//import Layout from './layout/Layout'
import Footer from './components/Footer'
import Header from './components/Header'
import ScrollToTop from './components/ScrollToTop'
//import CarouselImage from './components/CarouselImage'

function App() {
 // const [count, setCount] = useState(0)

  return (
    <div >
    <Header/>
      
    <main>
     
      <Outlet/>
    </main>
    <Footer />
          <div className="h-[20px] p-10">
        <h1 className="text-3xl font-bold"></h1>
      </div>

      <ScrollToTop />

    </div>
     
    
    
  )
   

  }

export default App
