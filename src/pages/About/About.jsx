import './About.css';

export default function About() {
  return (
    <div className="about">
      <div className="container">
        <h2 className="about-title">ABOUT COMPONENT</h2>
        
        <div className="divider">
          <div className="line"></div>
          <i className="fa-solid fa-star"></i>
          <div className="line"></div>
        </div>

        <div className="about-content">
          <div className="column">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="column">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}