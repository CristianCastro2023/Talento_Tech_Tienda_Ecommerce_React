const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY;
const UPLOAD_URL = `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`;

/**
 * Sube una imagen a ImgBB y retorna la URL publica.
 * @param {File} file
 * @returns {Promise<string>}
 */
export const uploadImage = async (file) => {
  if (!IMGBB_API_KEY) {
    throw new Error("Falta configurar VITE_IMGBB_API_KEY en el archivo .env");
  }

  const formData = new FormData();
  formData.append("image", file);

  const response = await fetch(UPLOAD_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Error al subir la imagen a ImgBB");
  }

  const data = await response.json();
  if (!data.success || !data.data?.url) {
    throw new Error("ImgBB no devolvió una URL válida");
  }

  return data.data.url;
};
