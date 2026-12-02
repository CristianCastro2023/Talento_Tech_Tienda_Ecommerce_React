import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { subscribeToProducts } from "../../services/productsService";

export const ItemListContainer = () => {
  const { category } = useParams();
  const currentKey = category ?? "__all__";
  const [state, setState] = useState({
    products: [],
    error: null,
    loadedKey: null,
  });

  useEffect(() => {
    const unsubscribe = subscribeToProducts(
      (data) => {
        setState({ products: data, error: null, loadedKey: currentKey });
      },
      (err) => {
        setState({
          products: [],
          error: err?.message || "Error al cargar los productos",
          loadedKey: currentKey,
        });
      },
      category,
    );

    return () => unsubscribe();
  }, [category, currentKey]);

  const loading = state.loadedKey !== currentKey;

  if (loading) return <p>Cargando...</p>;
  if (state.error) return <p>{state.error}</p>;

  return (
    <section>
      <h1>{category ? `Productos: ${category}` : "Productos"}</h1>
      <ItemList products={state.products} />
    </section>
  );
};
