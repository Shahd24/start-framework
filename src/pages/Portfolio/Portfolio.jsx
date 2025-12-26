import { useState } from 'react';
import './Portfolio.css';
import port1 from '../../assets/poert1.png';
import port2 from '../../assets/port2.png';
import port3 from '../../assets/port3.png';

export default function Portfolio() {
  const [model, setModel] = useState(false);
  const [tempImgSrc, setTempImgSrc] = useState('');

  const images = [port1, port2, port3, port1, port2, port3];

  return (
    <section className="portfolio-wrapper">
      <div className="container">
        
        <div className="text-center py-4">
          <h2 className="portfolio-title">PORTFOLIO COMPONENT</h2>
          <div className="star-divider dark">
            <div className="line"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line"></div>
          </div>
        </div>

      
        <div className="row g-4">
          {images.map((img, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="portfolio-item" onClick={() => { setTempImgSrc(img); setModel(true); }}>
                <img src={img} className="w-100 rounded-3" alt="project" />
                <div className="plus-layer">
                  <i className="fa-solid fa-plus text-white"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

     
      {model && (
        <div className="custom-model open" onClick={() => setModel(false)}>
          <img src={tempImgSrc} alt="preview" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
}