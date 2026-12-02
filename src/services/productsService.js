import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

// Referencia global a la coleccion "products" en Firestore
const productsRef = collection(db, "products");

// Normaliza campos (soporta tanto "name" como "nombre", etc.)
const formatProduct = (docSnap) => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    ...data,
    name: data.name ?? data.nombre ?? "Producto sin nombre",
    description: data.description ?? data.descripcion ?? "",
    price: Number(data.price ?? data.precio ?? 0),
    image: data.image ?? data.imagen ?? "",
    category: data.category ?? data.categoria ?? "",
  };
};

/* -------------------------------------------------------------------------- */
/*                               TRAER PRODUCTOS                              */
/* -------------------------------------------------------------------------- */
export const getProducts = async () => {
  try {
    const snapshot = await getDocs(productsRef);
    return snapshot.docs.map(formatProduct);
  } catch (error) {
    console.log("Error al traer productos", error);
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                    ESCUCHAR PRODUCTOS EN TIEMPO REAL                       */
/* -------------------------------------------------------------------------- */
export const subscribeToProducts = (onData, onError, category) => {
  const targetQuery = category
    ? query(productsRef, where("category", "==", category))
    : productsRef;

  return onSnapshot(
    targetQuery,
    (snapshot) => {
      const productsFormat = snapshot.docs.map(formatProduct);
      onData(productsFormat);
    },
    (error) => {
      console.error("Error al escuchar productos en tiempo real:", error);
      if (onError) onError(error);
    },
  );
};

/* -------------------------------------------------------------------------- */
/*                            TRAER PRODUCTO POR ID                           */
/* -------------------------------------------------------------------------- */
export const getProductById = async (id) => {
  try {
    const productRef = doc(productsRef, id);
    const snapshot = await getDoc(productRef);

    if (snapshot.exists()) {
      return formatProduct(snapshot);
    }
    return null;
  } catch (error) {
    console.error("Error al traer producto por ID:", error);
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                  ESCUCHAR PRODUCTO POR ID EN TIEMPO REAL                   */
/* -------------------------------------------------------------------------- */
export const subscribeToProductById = (id, onData, onError) => {
  const productRef = doc(productsRef, id);

  return onSnapshot(
    productRef,
    (snapshot) => {
      if (snapshot.exists()) {
        onData(formatProduct(snapshot));
      } else {
        onData(null);
      }
    },
    (error) => {
      console.error("Error al escuchar producto por ID:", error);
      if (onError) onError(error);
    },
  );
};

/* -------------------------------------------------------------------------- */
/*                          SI FILTRAMOS POR CATEGORY                         */
/* -------------------------------------------------------------------------- */
export const getByCategory = async (category) => {
  try {
    const queryRef = category
      ? query(productsRef, where("category", "==", category))
      : productsRef;

    const snapshot = await getDocs(queryRef);
    return snapshot.docs.map(formatProduct);
  } catch (error) {
    console.error("Error al filtrar productos:", error);
    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                              ALTA DE PRODUCTO                              */
/* -------------------------------------------------------------------------- */
export const createProduct = async (productData) => {
  try {
    const payload = {
      name: productData.name.trim(),
      price: Number(productData.price),
      category: productData.category.trim().toLowerCase(),
      description: productData.description.trim(),
      image: productData.image.trim(),
    };

    const docRef = await addDoc(productsRef, payload);
    return docRef.id;
  } catch (error) {
    console.error("Error al crear producto:", error);
    throw error;
  }
};
