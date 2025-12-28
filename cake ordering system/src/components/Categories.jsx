import "./Categories.css";

function Categories() {
  return (
    <div className="category-section">

      {/* INFO BOX */}
      <div className="info-box">
        <h3 className="info-heading">Online Cake Shop</h3>
        <p className="info-text">
          Online Cake Shop is one of the leading platforms for ordering delicious
          cakes and bakery products online. This website allows customers to
          browse various cake categories such as eggless cakes, kids cakes,
          photo cakes, and premium cakes. Our goal is to provide fresh,
          high-quality cakes for every celebration at affordable prices.
          Our Online Cake Shop offers a delightful collection of freshly baked cakes and bakery items crafted with care and quality ingredients.
           Customers can easily browse different cake categories, view images, and choose the perfect cake for any celebration.
        </p>
      </div>

      {/* CATEGORY IMAGES */}
      <div className="category-grid">
        <div className="category-card">
          <img src="/images/eggless.jfif" alt="Eggless Cake" />
          <p>Fruit Cake</p>
        </div>

        <div className="category-card">
          <img src="/images/kids.jfif" alt="Kids Cake" />
          <p>Red Velvet Cake</p>
        </div>

        <div className="category-card">
          <img src="/images/photo.jfif" alt="Photo Cake" />
          <p>Beer Cake</p>
        </div>

        <div className="category-card">
          <img src="/images/premium.jfif" alt="Premium Cake" />
          <p>Pound Cake</p>
        </div>

       

        <div className="category-card">
          <img src="/images/drycake.jfif" alt="Dry Cakes" />
          <p>Oreo Cake</p>
        </div>
        <div className="category-card">
          <img src="/images/cupcake.jfif" alt="cupcake Cakes" />
          <p>Cheese Cake</p>
        </div>
         <div className="category-card">
          <img src="/images/img5.jfif" alt="cupcake Cakes" />
          <p>Strawberry Cake</p>
        </div>
         <div className="category-card">
          <img src="/images/img3.jpeg  " alt="Chocolate Cakes" />
          <p>Chocolate Cake</p>
        </div>
         <div className="category-card">
          <img src="/images/img2.jfif" alt="Moose Cake" />
          <p>Moose Cake</p>
        </div>
         <div className="category-card">
          <img src="/images/img4.jfif" alt="Wipping Cake" />
          <p>Wipping Cake</p>
        </div>
      </div>

    </div>
  );
}

export default Categories;
