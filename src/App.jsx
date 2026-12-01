import About from "./Component/About/About"
import Contact from "./Component/Contact/Contact"
import Footer from "./Component/Footer/Footer"
import HeroSection from "./Component/Hero/HeroSection"
import OurProject from "./Component/Project/OurProject"
import Services from "./Component/Services/Services"
import MSelider from "./Component/Mselider/MSelider"
import Tech from "./Component/Tech/Tech"




function App() {
  

  return (
    <>
       <>
       <HeroSection/>
       </>
       <>
        <About/> 
       </>
       <>
       <MSelider/>
       </>
          <> 
              
              <Contact/>
          </>
          <>
          <Services/>
          </>
            {/* <> 
              <Tech/>
            
            </> */}

          <>
          <OurProject/>
          </>
        <>
         <Footer/>
        </>
    </>
  )
}

export default App
