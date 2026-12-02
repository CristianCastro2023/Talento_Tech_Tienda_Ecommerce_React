import { Link } from "react-router-dom";
import "./ProductForm.css";

export const ProductForm = ({
  product,
  file,
  previewUrl,
  loading,
  error,
  createdId,
  onChange,
  onFileChange,
  onSubmit,
}) => {
  return (
    <div className="product-form-card">
      <form className="product-form" onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre del producto</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Ej: Zapatilla Deportiva Nike Azul"
            value={product.name}
            onChange={onChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="price">Precio ($)</label>
            <input
              id="price"
              name="price"
              type="number"
              min="1"
              step="any"
              placeholder="50000"
              value={product.price}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Categoría</label>
            <select
              id="category"
              name="category"
              value={product.category}
              onChange={onChange}
              required
            >
              <option value="">Seleccionar categoría</option>
              <option value="hombre">Hombre</option>
              <option value="mujer">Mujer</option>
              <option value="infantil">Infantil</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe las características del producto..."
            value={product.description}
            onChange={onChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageFile">Subir imagen (ImgBB)</label>
          <input
            id="imageFile"
            name="imageFile"
            type="file"
            accept="image/*"
            onChange={onFileChange}
          />
          <span className="form-hint">
            {file
              ? `Archivo seleccionado: ${file.name}`
              : "Podés subir una imagen desde tu PC o pegar una URL abajo."}
          </span>
        </div>

        <div className="form-group">
          <label htmlFor="image">O pegar URL de imagen</label>
          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://i.ibb.co/..."
            value={product.image}
            onChange={onChange}
            disabled={Boolean(file)}
          />
        </div>

        {previewUrl && (
          <div className="image-preview-box">
            <img src={previewUrl} alt="Vista previa del producto" />
          </div>
        )}

        {error && <p className="form-feedback error">{error}</p>}

        {createdId && (
          <div className="form-feedback success">
            <span>Producto agregado correctamente a Firebase 🎉</span>
            <div className="success-links">
              <Link to="/">Ver listado de productos</Link>
              <Link to={`/product/${createdId}`}>Ver detalle del producto</Link>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="btn bg-primary primary"
          disabled={loading}
        >
          {loading ? "Guardando producto..." : "Agregar producto"}
        </button>
      </form>
    </div>
  );
};
