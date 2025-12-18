export default function Modal({ children, onClose }) {
  return (
    <div style={{ background: "#0008", padding: "1rem" }}>
      <div style={{ background: "white", padding: "1rem" }}>
        {children}
        <button onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
}
