export default function ProductDetail({ product }) {
  return (
    <div>
      <h3>Detalle del producto</h3>
      <p>ID: {product.id}</p>
      <p>Nombre: {product.name}</p>
      <p>Precio: {product.price} €</p>
      <p>Descripción: {product.description}</p>
      <p>Stock: {product.stock}</p>
    </div>
  );
}
