import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuthContext } from "../contexts/AuthContext";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
const AddFormByCategory = ({
  setOpenAddWork,
  selectedCategory,
  fetchWorks,
}) => {
  const { user } = useAuthContext();
  const [workName, setWorkName] = useState("");
  const [workStatus, setWorkStatus] = useState("in-progress");
   const [errorMsg, setErrorMsg] = useState("");
  const handleSubmit = async () => {
    if(workName==""||workStatus==""||selectedCategory==""){
      setErrorMsg("Please fill all the fields.");
      return;
    }
    const { data, err } = await supabase.from("works").insert([
      {
        work: workName,
        status: workStatus,
        userid: user.id,
        categoryid: selectedCategory,
      },
    ]);
    if (err) {
      console.log(err);
    } else {
      fetchWorks();
      setOpenAddWork(false);
    }
  };
  return (
    <div className="fixed h-screen w-screen top-0 left-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 100 }}
        className="flex h-full w-full backdrop-blur-xl justify-center items-center "
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.25 }}
          animate={{ scale: 1, opacity: 100 }}
          className="relative rounded-lg px-4 py-8 bg-white shadow-2xl"
        >
          <button
            onClick={() => setOpenAddWork(false)}
            className="absolute top-2 right-3 hover:cursor-pointer"
          >
            <X size={16} />
          </button>
          <div className="flex flex-col gap-2">
            <input
              type="text"
              onFocus={()=>setErrorMsg('')}
              value={workName}
              onChange={(e) => setWorkName(e.target.value)}
              placeholder="work name"
              className="border focus:outline-0 px-2 py-1 rounded-sm"
            />
            <select
            onFocus={()=>setErrorMsg('')}
              onChange={(e) => setWorkStatus(e.target.value)}
              className="border focus:outline-0 px-2 py-1 rounded-sm"
            >
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
            </select>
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
            <button
              onClick={handleSubmit}
              className="bg-[#4B164C] text-white py-1 rounded-lg hover:cursor-pointer"
            >
              Add
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AddFormByCategory;
