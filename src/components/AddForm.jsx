import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuthContext } from "../contexts/AuthContext";
import { motion ,AnimatePresence} from "motion/react";
import { X } from "lucide-react";
const AddForm = ({ setOpenAdd, categories, fetchCategories, fetchWorks }) => {
  const { user } = useAuthContext();
  const [workName, setWorkName] = useState("");
  const [status, setStatus] = useState("in-progress");
  const [category, setCategory] = useState("");
  const [categoryInput, setCategoryInput] = useState("");
  const [openCategoryAdd, setOpenCategoryAdd] = useState(false);
   const [errorMsg, setErrorMsg] = useState("");
  const handleSubmit = async () => {
    if(workName==''||status==""||category==""){
      setErrorMsg("Please fill all fields.");
      return;
    }
    const { data, err } = await supabase.from("works").insert([
      {
        userid: user.id,
        work: workName,
        status: status,
        categoryid: category,
      },
    ]);
    if (err) {
      console.log(err);
    } else {
      setOpenAdd(false);
      fetchCategories();
      fetchWorks();
    }
  };
  const handleCategorySubmit = async () => {
    const { data, err } = await supabase.from("categories").insert([
      {
        categoryname: categoryInput,
        userid: user.id,
      },
    ]);
  };
  return (
    
  <motion.div
    key="overlay"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
    className="fixed h-screen w-screen top-0 right-0 flex justify-center items-center backdrop-blur-2xl"
  >
    <motion.div
      key="modal"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-2 p-8 bg-white relative shadow-xl rounded-sm"
    >
      <button
        onClick={() => setOpenAdd(false)}
        className="absolute top-3 right-3 hover:cursor-pointer"
      >
        <X size={14} />
      </button>

      {/* Inputs */}
      <input
       onFocus={()=>setErrorMsg('')}
        type="text"
        value={workName}
        className="border px-3 py-1 focus:outline-0 rounded-sm"
        onChange={(e) => setWorkName(e.target.value)}
        placeholder="work name"
      />
      <select
       onFocus={()=>setErrorMsg('')}
        value={status}
        className="border px-3 py-1 focus:outline-0 rounded-sm"
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="in-progress">In-Progress</option>
        <option value="pending">Pending</option>
      </select>

      {/* Category Dropdown */}
      <select
      onFocus={()=>setErrorMsg('')}
        value={category}
        className="border px-3 py-1 focus:outline-0 rounded-sm"
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="" disabled>Select category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.categoryname}
          </option>
        ))}
      </select>

      {/* Toggle Add Category */}
      <button
        onClick={() => setOpenCategoryAdd((p) => !p)}
        className="bg-[#4B164C] text-white hover:cursor-pointer py-1 rounded-sm"
      >
        {openCategoryAdd ? "Close Category Add" : "Add Category"}
      </button>

      {/* Animated Category Input */}
      <AnimatePresence>
        {openCategoryAdd && (
          <motion.div
            key="category-add-box"
            initial={{ opacity: 0, height: 0, scale: 0.8 }}
            animate={{ opacity: 1, height: "auto", scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
            className="flex gap-1 flex-col w-full items-center overflow-hidden"
          >
            <input
              type="text"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              placeholder="category type here"
              className="border px-3 py-1 focus:outline-0 rounded-sm"
            />
            <button
              className="bg-[#4B164C] w-full text-white hover:cursor-pointer py-1 rounded-sm px-2"
              onClick={() => {
                handleCategorySubmit();
                setOpenCategoryAdd(false);
                setCategoryInput("");
                fetchCategories();
              }}
            >
              Add
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <button
        className="bg-[#4B164C] text-white hover:cursor-pointer py-1 rounded-sm disabled:bg-[#4B164C]/20"
        onClick={handleSubmit}
        disabled={openCategoryAdd}
      >
        Submit
      </button>
    </motion.div>
  </motion.div>


  );
};

export default AddForm;
