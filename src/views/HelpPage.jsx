import { Link, Outlet } from "react-router-dom";

export default function HelpPage() {
  return (
    <div>
      <h2>Ayuda</h2>
      <Link to="faq">Preguntas frecuentes</Link> |{" "}
      <Link to="reference">Referencia</Link>
      <Outlet />
    </div>
  );
}
