import { FaLaptopCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa";
import Card from 'react-bootstrap/Card';
function Services() {
  return (
    <section id="services" className="py-5">
      <div className="container">
        <h2 className="mb-4">Services</h2>
        <div className="row">
 <article className="col-md-4 mb-3">
         <Card style={{ width: '22rem' ,height:'16rem'}}>
         <FaLaptopCode size={50} color="#FFF" className="mb-3" />
      <Card.Body>
        <Card.Title>Web Design</Card.Title>
        <Card.Text>
         Designing responsive and engaging websites tailored to user needs
        </Card.Text>
      </Card.Body>
    </Card>
   </article>

          <article className="col-md-4 mb-3">
              <Card style={{ width: '22rem' ,height:'16rem'}}>
               <FaMobileAlt size={50} color="#fff" className="mb-3" />
      <Card.Body>
        <Card.Title>App Design</Card.Title>
        <Card.Text>
        Crafting seamiess and user-frindly mobile app interface
        </Card.Text>
      </Card.Body>
    </Card>
          </article>

          <article className="col-md-4 mb-3">
             <Card style={{ width: '22rem' ,height:'16rem'}}>
 <FaPaintBrush size={50} color="#fff" className="mb-3" />
      <Card.Body>
        <Card.Title>UI/UX</Card.Title>
        <Card.Text>
          creating intutive and visually appealing designs that enhance user experience
        </Card.Text>
      </Card.Body>
    </Card>
          </article>

        </div>
      </div>
    </section>
  );
}
export default Services