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
        <h1>Discover your next favourite</h1>

        <p>
          Browse {totalMovies} movies and build your Watch Later collection.
        </p>

        <button className="hero-btn">
          Explore Movies
        </button>
      </div>
    </section>
  );
};

export default Hero;