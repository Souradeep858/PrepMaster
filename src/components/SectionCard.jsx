import { useNavigate } from "react-router-dom";

function SectionCard({ title, desc, route }) {
  const navigate = useNavigate();

  return (
    <div className="section-card">
      <div className="section-content">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>

      <button onClick={() => navigate(route)}>
        Know more →
      </button>
    </div>
  );
}

export default SectionCard;