export default function ProductList({ products, onSelect }) {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id} onClick={() => onSelect(p)}>
          {p.id} - {p.name}
        </li>
      ))}
    </ul>
  );
}
