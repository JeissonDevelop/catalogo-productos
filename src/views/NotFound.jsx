import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container py-32 text-center">
      <h1 className="font-serif text-6xl font-bold mb-4">404</h1>
      <p className="text-xl text-muted mb-8">Página no encontrada</p>
      <Link to="/" className="btn-primary inline-flex items-center">
        Volver al inicio
        <ArrowRight className="ml-2 h-5 w-5" />
      </Link>
    </div>
  );
}
