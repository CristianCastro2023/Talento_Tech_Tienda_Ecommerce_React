import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { subscribeToProductById } from "../../services/productsService";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [state, setState] = useState({
    itemDetail: null,
    error: null,
    loadedId: null,
  });

  useEffect(() => {
    if (!id) return;

    const unsubscribe = subscribeToProductById(
      id,
      (product) => {
        setState({ itemDetail: product, error: null, loadedId: id });
      },
      (err) => {
        setState({
          itemDetail: null,
          error: err?.message || "Error al cargar el producto",
          loadedId: id,
        });
      },
    );

    return () => unsubscribe();
  }, [id]);

  const loading = Boolean(id) && state.loadedId !== id;

  if (loading) return <p>Cargando...</p>;
  if (state.error) return <p>{state.error}</p>;
  if (!state.itemDetail) return <p>Producto no encontrado</p>;

  return (
    <section>
      <h1>Detalles del producto</h1>
      <div className="products-container">
        <ItemDetail item={state.itemDetail} />
      </div>
    </section>
  );
};
