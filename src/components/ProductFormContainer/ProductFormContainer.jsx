import { useState } from "react";
import { createProduct } from "../../services/productsService";
import { uploadImage } from "../../services/uploadImage";
import { ProductForm } from "./ProductForm";

const INITIAL_PRODUCT = {
  name: "",
  price: "",
  category: "",
  description: "",
  image: "",
};

export const ProductFormContainer = () => {
  const [product, setProduct] = useState(INITIAL_PRODUCT);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [createdId, setCreatedId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
    if (name === "image" && !file) {
      setPreviewUrl(value);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0] ?? null;
    setFile(selectedFile);

    if (!selectedFile) {
      setPreviewUrl(product.image);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setCreatedId(null);

    if (!product.name.trim() || !product.category || !product.description.trim()) {
      setError("Completá todos los campos obligatorios.");
      return;
    }

    if (!product.price || Number(product.price) <= 0) {
      setError("Ingresá un precio válido mayor a 0.");
      return;
    }

    if (!file && !product.image.trim()) {
      setError("Seleccioná una imagen o ingresá una URL de imagen.");
      return;
    }

    try {
      setLoading(true);
      const imageUrl = file ? await uploadImage(file) : product.image.trim();

      const newProductId = await createProduct({
        ...product,
        price: Number(product.price),
        image: imageUrl,
      });

      setCreatedId(newProductId);
      setProduct(INITIAL_PRODUCT);
      setFile(null);
      setPreviewUrl("");
      e.target.reset();
    } catch (err) {
      setError(err?.message || "No se pudo guardar el producto.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-section">
      <h1>Alta de productos</h1>
      <ProductForm
        product={product}
        file={file}
        previewUrl={previewUrl}
        loading={loading}
        error={error}
        createdId={createdId}
        onChange={handleChange}
        onFileChange={handleFileChange}
        onSubmit={handleSubmit}
      />
    </section>
  );
};
