
import Card from 'react-bootstrap/Card';

function Projects() {
  return (
      <section id="projects" className="py-5">
      <div className="container">
        <h2 className="mb-4">My Projects</h2>
        <h6 style={{ color: '#fff', textAlign:'center' }}>Discover the projects that showcase my passion for design and innovation</h6>
        <div className="row">
 <article className="col-md-4 mb-3">
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="/images/GridView.png"style={{ height: '250px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>Delicacy app</Card.Title>
        <Card.Text>
         An app for browsing and purchasing healthy foods, allowing users to add products to their cart, check out easily, and view detailed ingredients and nutritional benefits.
        </Card.Text>
      </Card.Body>
    </Card>
    </article>
     <article className="col-md-4 mb-3">
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="/images/portfolio.jpg" style={{ height: '250px', objectFit: 'cover' }}/>
      <Card.Body>
        <Card.Title>Portfolio App</Card.Title>
        <Card.Text>
A personal portfolio showcasing my skills, projects, and experience as a UI/UX designer. It highlights my work with interactive sections, project details, and a clean, responsive design.
        </Card.Text>
      </Card.Body>
    </Card>
    </article>
     <article className="col-md-4 mb-3">
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="images/to do.webp"   style={{ height: '250px', objectFit: 'cover' }}/>
      <Card.Body>
        <Card.Title>To-Do List App</Card.Title>
        <Card.Text>
          A simple and efficient app to manage tasks, allowing users to add, edit, and delete items, mark tasks as completed, and stay organized throughout the day.
        </Card.Text>
      </Card.Body>
    </Card>
    </article>
    </div>
    </div>
     </section>

  );
}

export default Projects;