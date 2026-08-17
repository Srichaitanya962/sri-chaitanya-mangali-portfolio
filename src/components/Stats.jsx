import { stats } from "../data/personal";
import "../styles/stats.css";

function Stats() {
  return (
    <section id="stats">
      <div className="container">
        <div className="stats__grid reveal">
          {stats.map((stat) => (
            <div key={stat.label} className="stats__item">
              <div className="stats__value">{stat.value}</div>
              <div className="stats__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
