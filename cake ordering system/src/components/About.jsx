import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <img src="/images/img.jpg" alt="Sweet Cupcake" />
          <div className="image-overlay">
            <h2>Sweet Cupcake</h2>
            <p>Made with love</p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h2>About Online Cake Shop</h2>
          <p>
            Online Cake Shop is one of the leading platforms for ordering cakes
            and bakery products online. Customers can browse various cake
            categories, view attractive cake designs, and place orders easily.
          </p>
          <p>
            Our mission is to deliver fresh and delicious cakes to your doorstep
            while providing a smooth and enjoyable online shopping experience.
            We believe every celebration deserves something sweet and special. Our online cake shop offers freshly prepared cakes using quality ingredients, ensuring great taste and beautiful presentation for birthdays, weddings, and special moments.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;
