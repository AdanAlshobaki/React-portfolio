
import Home from "./React Simple project/home"
import Navbar from "./React Simple project/mynavbar";
    import 'bootstrap-icons/font/bootstrap-icons.css';
import Skills from "./React Simple project/skills";
import Services from "./React Simple project/Services";
import Education from "./React Simple project/education";
import Experience from "./React Simple project/experience";
import Projects from "./React Simple project/projects";
import Testimonials from "./React Simple project/testimonials ";
import ContactUs from "./React Simple project/contactUs";
import Footer from "./React Simple project/footer";


function  myapp(){

  return(
    <>
    <Navbar/>
<Home/>
<Skills/>
<Services/>
<Education/>
<Experience/>
<Projects/>
<Testimonials/>
< ContactUs/>
<Footer/>

    </>

  );

}
export default myapp;