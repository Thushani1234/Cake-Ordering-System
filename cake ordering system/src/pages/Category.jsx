import "./Category.css";

function Category() {
  const categories = [
    { name: "Eggless Cake", img: "/images/eggless.jfif" },
    { name: "Kids Cake", img: "/images/kids.jfif" },
    { name: "Photo Cake", img: "/images/photo.jfif" },
    { name: "Premium Cake", img: "/images/premium.jfif" },
    { name: "Dry Cake", img: "/images/drycake.jfif" },
    { name: "Cheese Cake", img: "/images/cupcake.jfif" },
    { name: "Dry Cake", img: "/images/img.jpg" },
    { name: "Dry Cake", img: "/images/img2.jfif" },
    { name: "Dry Cake", img: "/images/img5.jfif" },
    { name: "Dry Cake", img: "/images/img4.jfif" },
    { name: "Dry Cake", img: "/images/img3.jpeg" },
    { name: "Dry Cake", img: "/images/banner3.jpg" },
    { name: "Dry Cake", img: "/images/banner2.webp" },
    { name: "Dry Cake", img: "/images/banner.webp" },
    { name: "Dry Cake", img: "/images/img6.jfif" },
    { name: "Dry Cake", img: "/images/img7.jfif" },
     { name: "Dry Cake", img: "/images/img8.jfif" },
     { name: "Dry Cake", img: "/images/img9.jfif" },



  ];

  return (
    <section className="category-page">

      {/* HEADER */}
     <div className="page-header">
  <h2>Cake Categories</h2>
 
</div>


      {/* GRID */}
      <div className="category-gri">
        {categories.map((cat, index) => (
          <div className="category-car" key={index}>
            <img src={cat.img} alt={cat.name} />

            <div className="category-overlay">
              <h3>{cat.name}</h3>
              <button>View Cakes</button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Category;