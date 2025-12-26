import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h3>LOCATION</h3>
          <p>2215 John Daniel Drive</p>
          <p>Clark, MO 65243</p>
        </div>
        <div>
          <h3>AROUND THE WEB</h3>
          <div className="icons">
            <i className="fa-brands fa-facebook mx-2 "></i>
<i className="fa-brands fa-twitter mx-2"></i>
<i className="fa-brands fa-linkedin-in mx-2"></i>
<i className="fa-solid fa-globe mx-2"></i>
          </div>
        </div>
        <div className='right'>
          <h3>ABOUT FREELANCER</h3>
          <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright © Your Website 2025</p>
      </div>
    </footer>
  );
}