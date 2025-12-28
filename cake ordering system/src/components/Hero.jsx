import { useEffect, useState } from "react";
import "./Hero.css";

const images = [
  "/images/banner.jfif",
  "/images/banner3.jpg",
  "/images/banner.webp",
  

];

function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      
    </div>
  );
}

export default Hero;
