import './StarDivider.css';

export default function StarDivider({ color = "white" }) {
  return (
    <div className={`star-divider ${color === "dark" ? "star-dark" : ""}`}>
      <div className="line"></div>
       <i className="fas fa-star"></i>
      <div className="line"></div>
    </div>
  );
}