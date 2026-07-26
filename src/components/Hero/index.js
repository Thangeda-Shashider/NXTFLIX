import "./index.css";
import heroBackground from "../../assets/images/hero-background.jpg";

const Hero = ({ totalMovies }) => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${heroBackground})`,
      }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Discover your next favourite</h1>

          <p>
            Browse {totalMovies}+ titles across every genre.
            Add to Watch Later and pick up anytime.
          </p>

          
        </div>
      </div>
    </section>
  );
};

export default Hero;