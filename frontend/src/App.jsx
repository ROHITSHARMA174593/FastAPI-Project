import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaArrowUp } from "react-icons/fa";
import { MdEdit, MdDelete } from "react-icons/md";

const App = () => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    quantity: "",
  });

  const [products, setProducts] = useState([]);
  const [warning, setWarning] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  //? GET Request ✅ Fetch products once at start
  useEffect(() => {
    axios
      .get("http://localhost:8000/product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  //? Input Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //? ADD Product
  const handleAdd = async (E) => {
    E.preventDefault()
    if (
      !formData.name ||
      !formData.description ||
      !formData.price ||
      !formData.quantity
    ) {
      setWarning("⚠️ Please fill all fields!");
      setTimeout(() => setWarning(""), 3000);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8000/create", formData);
      setProducts((prev) => [...prev, res.data]);
      setFormData({
        id: "",
        name: "",
        description: "",
        price: "",
        quantity: "",
      });
      setWarning("✅ Product Added Successfully!");
      setTimeout(() => setWarning(""), 3000);
    } catch (err) {
      console.log(err.message);
    }
  };

  //? EDIT Product - Load data into form
  const handleEdit = (product) => {
    setFormData(product);
    setIsEdit(true);
  };

  //? UPDATE Product (PUT Request)
  const handleUpdate = async () => {
    try {
      const res = await axios.put(
        `http://localhost:8000/update/${formData.id}`,
        formData
      );
      setProducts((prev) =>
        prev.map((p) => (p.id === formData.id ? res.data : p))
      );
      setIsEdit(false);
      setFormData({
        id: "",
        name: "",
        description: "",
        price: "",
        quantity: "",
      });
      setWarning("✅✅ Product Updated Successfully! ✅✅");
      setTimeout(() => setWarning(""), 3000);
    } catch (err) {
      console.log(err.message);
    }
  };

  //? DELETE Request
  //? DELETE Request
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/deletedata/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id)); // UI update
      setWarning("🗑️ Product Deleted Successfully!");
      setTimeout(() => setWarning(""), 3000);
    } catch (err) {
      console.log("Delete Error:", err.message);
    }
  };

  return (
    <div className="bg-linear-to-br from-[#6978e4] via-[#6b60be] to-[#654391] shadow-md w-full min-h-screen">
      <header className="w-full shadow-lg flex items-start justify-between px-6 py-6">
        <div className="flex gap-2 items-center">
          <div className="h-12 w-12 rounded-full overflow-hidden p-0.5">
            <img
              src="logo.webp"
              alt="Logo"
              className="w-full h-full object-center object-contain bg-black"
            />
          </div>
          <h1 className="text-white text-xl font-semibold tracking-wide">
            FourFive Trac
          </h1>
        </div>

        <nav>
          <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg backdrop-blur-md transition">
            Dashboard
          </button>
        </nav>
      </header>

      <section className="mt-12 px-20">
        <div className="flex items-center justify-between">
          <span className="px-4 py-3 bg-gray-200 rounded-2xl">
            Total : {products.length}
          </span>
          <input
            type="search"
            placeholder="Search by id, name or description ..."
            className="w-[32vw] h-10 rounded-xl bg-white text-black px-4 outline-none"
          />
        </div>

        <div className="flex justify-between items-center">
          <form className="w-[55vw] h-[45vh] bg-white mt-5 rounded-2xl">
            <h1 className="text-2xl font-bold pl-5 py-5">Add Product</h1>
            <div className="flex flex-wrap gap-4 px-5">
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="ID"
                className="border-2 rounded-md w-[14vw] px-3 py-1 text-xl focus:border-[#6b60be] outline-none"
              />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="NAME"
                className="border-2 rounded-md w-[14vw] px-3 py-1 text-xl focus:border-[#6b60be] outline-none"
              />
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                className="border-2 rounded-md w-[20vw] px-3 py-1 text-xl focus:border-[#6b60be] outline-none"
              />
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="border-2 rounded-md w-[14vw] px-3 py-1 text-xl focus:border-[#6b60be] outline-none"
              />
              <input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Quantity"
                className="border-2 rounded-md w-[14vw] px-3 py-1 text-xl focus:border-[#6b60be] outline-none"
              />
            </div>
            <button
              onClick={isEdit ? handleUpdate : handleAdd}
              className="bg-blue-500 text-white px-12 text-xl font-bold py-2 mx-5 mt-5 rounded m-1"
            >
              {isEdit ? "Update" : "Add"}
            </button>
            {warning && (
              <p className="text-red-600 font-medium text-lg ml-6 transition-opacity duration-300">
                {warning}
              </p>
            )}
          </form>

          <div className="w-[56vh] h-[33vh] bg-[#fbf8fb]">
            <div className="flex justify-between py-5 px-15">
              <div className="w-8 h-8 bg-[#6978e4]" />
              <h1 className="text-2xl font-bold text-[#6978e4]">
                Trac . Manage . Grow
              </h1>
            </div>
            <div className="text-center my-3">
              Streamline your inventory with smart product management that
              scales with your business
            </div>
            <div className="mt-5 flex items-center justify-center mx-10">
              Powered By &nbsp;
              <span className="text-[#f4b547] font-bold text-2xl">
                Rohit Sharma
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white w-[66vw] min-h-[45vh] mx-20 mt-12 rounded-2xl">
        <h1 className="text-3xl font-bold px-10 py-5 border-b-2 border-black">
          Products
        </h1>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white text-gray-700 border-b-2 border-black">
              <th className="py-3 px-6 font-semibold flex items-center gap-2">
                ID
                <FaArrowUp className="text-[#6b6fea] text-sm" />
              </th>
              <th className="py-3 px-6 font-semibold">NAME</th>
              <th className="py-3 px-6 font-semibold">DESCRIPTION</th>
              <th className="py-3 px-6 font-semibold">PRICE</th>
              <th className="py-3 px-6 font-semibold">QUANTITY</th>
              <th className="py-3 px-6 font-semibold">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((p, index) => (
                <tr key={index} className="border-t border-gray-200">
                  <td className="px-6 py-3">{p.id}</td>
                  <td className="px-6 py-3">{p.name}</td>
                  <td className="px-6 py-3">{p.description}</td>
                  <td className="px-6 py-3">{p.price}</td>
                  <td className="px-6 py-3">{p.quantity}</td>
                  <td className="flex items-center justify-center">
                    <div
                      className="px-2 py-3 text-blue-500 cursor-pointer text-xl"
                      onClick={() => handleEdit(p)}
                    >
                      <MdEdit />
                    </div>
                    <div
                      className="px-2 py-3 text-red-500 cursor-pointer text-xl"
                      onClick={() => deleteProduct(p.id)}
                    >
                      <MdDelete />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-5 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default App;
