import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { motion,AnimatePresence } from "motion/react";
import { X } from "lucide-react";
const EditCategory = ({ selectedCategory ,setOpenEditCategory,fetchCategories}) => {
  const [newName, setNewName] = useState("");
  const [newDesc, setnewDesc] = useState('');
    const [errorMsg, setErrorMsg] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      const { data, err } = await supabase
        .from("categories")
        .select("*")
        .eq("id", selectedCategory)
        .single();
      if (err) {
        console.log(err);
      } else {
        setNewName(data.categoryname);
        setnewDesc(data.categorydesc)
      }
    };
    if (selectedCategory) fetchData();
  }, [selectedCategory]);
  const updateCategory=async()=>{
    if(newName==''||newDesc==""){
      setErrorMsg("Please input all the fields.")
      return;
    }
    const {data,err}=await supabase.from("categories").update({categoryname:newName,categorydesc:newDesc}).eq("id",selectedCategory).select();
    if(err){
        console.log(err);
    }
    else{
        setOpenEditCategory(false);
        fetchCategories();
    }
  }
  return (
    <div className="h-screen w-screen fixed top-0 left-0">
      <motion.div initial={{opacity:0}} animate={{opacity:1}} className="h-full w-full flex backdrop-blur-2xl justify-center items-center">
        <motion.div initial={{opacity:0,scale:0.5}} animate={{opacity:1,scale:1}} transition={{ duration: 0.25 }} className="flex flex-col gap-2 px-4 py-8 bg-white rounded-lg  relative">
          <button className="absolute top-2 right-2 hover:cursor-pointer" onClick={()=>setOpenEditCategory(false)}><X size={16}/></button>
          <input
          onFocus={()=>setErrorMsg('')}
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="border rounded-sm focus:outline-0 px-2 py-1"
          />
          <textarea onFocus={()=>setErrorMsg('')} value={newDesc} className="border rounded-sm focus:outline-0 px-2 py-1 resize-none h-30" onChange={(e) => setnewDesc(e.target.value)}></textarea>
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
          <button onClick={updateCategory} className="bg-[#4B164C] py-1 rounded-sm text-white hover:cursor-pointer">Update</button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default EditCategory;
