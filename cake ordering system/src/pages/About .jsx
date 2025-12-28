import "./About.css";

function About() {
  return (
    <section className="about-advanced">

      {/* 1. INTRO WITH BACKGROUND IMAGE */}
      <div
        className="about-intro"
        style={{ backgroundImage: "url(/images/img33.avif)" }}
      >
        <div className="intro-overlay">
          <h1>Online Cake Shop</h1>
          <p>
            A modern digital bakery platform built to deliver happiness,
            convenience, and quality through technology.
          </p>
        </div>
      </div>

      {/* 2. STORY SECTION */}
      <div className="about-story">

        <div className="story-box">
          <h2>Our Story</h2>
          <p>
            Online Cake Shop was developed as a web-based application to simplify
            the traditional bakery ordering process using modern web
            technologies.
          </p>
          <p>
            Customers can browse cake categories, view images, and place orders
            online with ease and confidence.
          </p>
        </div>

        <div className="story-image">
          <img src="/images/about-cake.jpg" alt="Bakery Cakes" />
        </div>

      </div>

      {/* 3. CORE VALUES WITH IMAGES */}
      <div className="about-values">

        <div className="value-card">
          
          <h3>Quality</h3>
          <p>
            We use premium ingredients and maintain high standards in every
            product.
          </p>
        </div>

        <div className="value-card">
         
          <h3>Innovation</h3>
          <p>
            Built with modern technologies to ensure a smooth user experience.
          </p>
        </div>

        <div className="value-card">
          
          <h3>Trust</h3>
          <p>
            Customer satisfaction and transparency are our top priorities.
          </p>
        </div>

      </div>

      {/* 4. METRICS WITH BACKGROUND */}
      <div
        className="about-metrics"
        style={{ backgroundImage: "url(/images/img44.jpg)" }}
      >
        <div className="metric">
          <span>1000+</span>
          <p>Orders Completed</p>
        </div>

        <div className="metric">
          <span>50+</span>
          <p>Cake Categories</p>
        </div>

        <div className="metric">
          <span>500+</span>
          <p>Happy Customers</p>
        </div>

        <div className="metric">
          <span>24/7</span>
          <p>Online Access</p>
        </div>
      </div>

      {/* 5. CTA WITH IMAGE */}
      <div className="about-cta">

        <div className="cta-text">
          <h2>Designed for Every Celebration</h2>
          <p>
           Experience a smarter way to order cakes online with speed, simplicity, and style, designed to provide a smooth and enjoyable browsing experience for every customer. Our platform allows users to explore a wide range of cake categories, view detailed images, and place orders effortlessly, ensuring convenience, reliability, and satisfaction at ever.
          </p>
          <button>Explore Categories</button>
        </div>

        <div className="cta-image">
          <img src="/images/banner2.jpg" alt="Celebration Cake" />
        </div>

      </div>

    </section>
  );
}

export default About;
