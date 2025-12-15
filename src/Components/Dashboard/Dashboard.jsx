import React, { useEffect, useState } from "react";

const BASE_URL = "https://api.escuelajs.co/api/v1/products";

const getProducts = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

const addProduct = async (payload) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to add product");
  return res.json();
};

const updateProduct = async (id, payload) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to update product");
  return res.json();
};

const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete product");
  return res.json();
};

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [currentProduct, setCurrentProduct] = useState(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: 1,
    images: [""],
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openModal = (type, product = null) => {
    setModalType(type);
    setCurrentProduct(product);

    if (type === "edit" && product) {
      setForm({
        title: product.title,
        price: product.price,
        description: product.description,
        categoryId: product.category.id,
        images: product.images,
      });
    }

    if (type === "add") {
      setForm({
        title: "",
        price: "",
        description: "",
        categoryId: 1,
        images: [""],
      });
    }

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      price: Number(form.price),
      description: form.description,
      categoryId: Number(form.categoryId),
      images: form.images,
    };

    try {
      if (modalType === "add") {
        await addProduct(payload);
      } else {
        await updateProduct(currentProduct.id, payload);
      }

      await fetchProducts();
      setShowModal(false);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await deleteProduct(id);
      setData((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="p-4">Loading products...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Product Dashboard</h1>
        <button
          onClick={() => openModal("add")}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">S.No</th>
              <th className="border px-4 py-2 text-left">Image</th>
              <th className="border px-4 py-2 text-left">Description</th>
              <th className="border px-4 py-2 text-left">Price</th>
              <th className="border px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((product, index) => (
              <tr key={index} className="hover:bg-gray-50">
              
                <td className="border px-4 py-2">{index + 1}</td>

                
                <td className="border px-4 py-2">
                  <img
                    src={product.images?.[0]}
                    alt={product.title}
                    className="h-12 w-12 object-cover rounded"
                  />
                </td>

                
                <td className="border px-4 py-2">
                  <div className="font-semibold">{product.title}</div>
                </td>

                
                <td className="border px-4 py-2">${product.price}</td>

               
                <td className="border px-4 py-2 text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => openModal("view", product)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      View
                    </button>

                    <button
                      onClick={() => openModal("edit", product)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">
              {modalType === "add"
                ? "Add Product"
                : modalType === "edit"
                ? "Edit Product"
                : "Product Details"}
            </h2>

            {modalType === "view" ? (
              <>
                <img
                  src={currentProduct.images?.[0]}
                  className="h-40 w-full object-fit rounded"
                />
                <p className="mt-2">{currentProduct.description}</p>
                <button
                  onClick={() => setShowModal(false)}
                  className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
                >
                  Close
                </button>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Title"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Price"
                  className="border p-2 rounded"
                  required
                />
                <input
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Description"
                  className="border p-2 rounded"
                  required
                />
                <select className="border p-2 rounded">
                  <option value="">Select Category</option>

                  {data.map((product,index) => (
                    <option
                      key={index}
                      value={product.category.id}
                    >
                      {product.category.id}
                    </option>
                  ))}
                </select>
                <input
                  value={form.images[0] || ""}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      images: [e.target.value],
                    }))
                  }
                  placeholder="Image URL"
                  className="border p-2 rounded"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="bg-gray-500 text-white px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-green-500 text-white px-4 py-2 rounded"
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
