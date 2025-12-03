import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuthContext } from "../contexts/AuthContext";
import { motion,AnimatePresence } from "motion/react";
import { X } from "lucide-react";
const CategoryAddform = ({
  setOpenCategoryAdd,
  fetchCategories,
  fetchWorks,
}) => {
  const { user } = useAuthContext();
  const [categoryName, setCategoryName] = useState("");
  const [categoryDesc, setcategoryDesc] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const handleSubmit = async () => {
    if(categoryName==''||categoryDesc==''){
      setErrorMsg("Please input all the fields.");
      return;
    }
    const { data, err } = await supabase.from("categories").insert([
      {
        categoryname: categoryName,
        userid: user.id,
        categorydesc: categoryDesc,
      },
    ]);
    if (err) {
      console.log(err);
    } else {
      setOpenCategoryAdd(false);
      fetchCategories();
      fetchWorks();
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed h-screen w-screen top-0 right-0 flex justify-center items-center backdrop-blur-2xl"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col gap-2 p-8 bg-white relative shadow-xl rounded-sm"
      >
        <button
          onClick={() => setOpenCategoryAdd(false)}
          className="absolute top-3 right-3 hover:cursor-pointer"
        >
          <X size={14} />
        </button>
        <input
          type="text"
           onFocus={()=>setErrorMsg('')}
          placeholder="Category Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          className="border focus:outline-0 px-2 py-1 rounded-sm"
        />
        <textarea
          value={categoryDesc}
           onFocus={()=>setErrorMsg('')}
          placeholder="Category Short Description"
          className="border resize-none h-30 focus:outline-0 px-2 py-1 rounded-sm"
          onChange={(e) => setcategoryDesc(e.target.value)}
        ></textarea>
         <AnimatePresence>
            {errorMsg && (
              <motion.p
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className=" text-center text-red-500"
              >
                {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>
        <button onClick={handleSubmit} className="bg-[#4B164C] py-1 rounded-sm text-white hover:cursor-pointer">
          Add
        </button>
      </motion.div>
    </motion.div>
  );
};

export default CategoryAddform;
