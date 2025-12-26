
import avatar from '../../assets/avataaars.svg';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {}
      <img src={avatar} className="home-img" alt="avatar" />
      
      <h1>START FRAMEWORK</h1>
      <div className="divider">
        <div className="line"></div>
        <i className="fa-solid fa-star"></i>
        <div className="line"></div>
      </div>
      <p>Graphic Artist - Web Designer - Illustrator</p>
    </div>
  );
}