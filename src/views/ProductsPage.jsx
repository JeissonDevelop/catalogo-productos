import { useParams } from "react-router-dom";
import { useProductsViewModel } from "../viewmodels/useProductsViewModel";
import ProductList from "../components/ProductList";
import ProductDetail from "../components/ProductDetail";
import SearchBar from "../components/SearchBar";
import Modal from "../components/Modal";

export default function ProductsPage() {
  const { id } = useParams();
  const vm = useProductsViewModel();

  const productsToShow = id
    ? vm.products.filter((p) => p.id === Number(id))
    : vm.products;

  return (
    <div>
      <h2>Productos</h2>

      <SearchBar onSearch={vm.searchProduct} />

      <ProductList products={productsToShow} onSelect={vm.selectProduct} />

      {vm.selectedProduct && <ProductDetail product={vm.selectedProduct} />}

      {vm.searchError && (
        <Modal onClose={() => vm.setSearchError(false)}>
          Producto no encontrado
        </Modal>
      )}
    </div>
  );
}
