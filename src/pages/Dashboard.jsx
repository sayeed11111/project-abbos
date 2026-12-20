import { Link } from "react-router-dom";
import { team } from "../team.js";

// Bosh sahifa — team lead (Sayidislom) shu faylga javob beradi.
export default function Dashboard() {
  return (
    <div>
      <h2>Bosh sahifa</h2>
      <p>Har kim o'z sahifasida ishlaydi:</p>
      <ul>
        {team.map((m) => (
          <li key={m.path}><Link to={m.path}>{m.name}</Link></li>
        ))}
      </ul>
    </div>
  );
}
