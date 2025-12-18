import { useState } from "react";
import { Product } from "../models/Product";

// ViewModel: gestiona estado y lógica
export function useProductsViewModel() {
  const initialProducts = [
    new Product(1, "Portátil", 1200, "Portátil i7 16GB RAM", 5),
    new Product(2, "Ratón", 25, "Ratón inalámbrico", 20),
    new Product(3, "Teclado", 80, "Teclado mecánico", 10),
  ];

  const [products] = useState(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchError, setSearchError] = useState(false);

  const selectProduct = (product) => {
    setSelectedProduct(product);
  };

  const searchProduct = (text) => {
    const found = products.find(
      (p) =>
        p.name.toLowerCase().includes(text.toLowerCase()) ||
        p.id.toString() === text
    );

    if (found) {
      setSelectedProduct(found);
      setSearchError(false);
    } else {
      setSearchError(true);
    }
  };

  return {
    products,
    selectedProduct,
    searchError,
    selectProduct,
    searchProduct,
    setSearchError,
  };
}
