function ContactUs() {
  return (
    <section id="contact" className="py-5">
      <div className="container">
        <h2 className="mb-4">Contact Me</h2>
        <form onSubmit={(e)=> e.preventDefault()} aria-label="Contact form">
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="name" className="form-label">Name</label>
              <input id="name" className="form-control" type="text" required  placeholder="Enter your Name"/>
            </div>
            <div className="col-md-6">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" className="form-control" type="email" required placeholder="Enter your Email" />
            </div>
            <div className="col-12">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea id="message" className="form-control" rows="5" required placeholder="Enter your Message"></textarea>
            </div>
            <div className="col-12">
              <button className="btn btn-primary" type="submit">Send Message</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
export default ContactUs