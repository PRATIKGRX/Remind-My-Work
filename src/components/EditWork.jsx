import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
const EditWork = ({
  setOpenEditWork,
  editableId,
  categories,
  works,
  fetchWorks,
}) => {
  const [editing, setEditing] = useState("");
  const [setStatus, setSetStatus] = useState("in-progress");
  const [newCategory, setNewCategory] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const editingWork = works.find((w) => w.id === editableId);
  useEffect(() => {
    setEditing(editingWork.work);
    setNewCategory(editingWork.categoryid);
  }, [editableId]);
  const handleUpdate = async () => {
    if (editing == "" || setStatus == "" || newCategory == "") {
      setErrorMsg("Please input all the fields.");
      return;
    }
    const { data, err } = await supabase
      .from("works")
      .update({ work: editing, status: setStatus, categoryid: newCategory })
      .eq("id", editableId)
      .select();
    if (err) {
      console.log(err);
    } else {
      fetchWorks();
      setOpenEditWork(false);
    }
  };
  return (
    <div className="h-screen w-screen fixed top-0 left-0">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="h-full w-full backdrop-blur-lg flex justify-center items-center"
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col gap-2 px-4 py-8 shadow-xl rounded-xl relative bg-white"
        >
          <button
            className="absolute top-2 right-2 hover:cursor-pointer"
            onClick={() => setOpenEditWork(false)}
          >
            <X size={14} />
          </button>
          <input
            type="text"
            value={editing}
            onFocus={()=>setErrorMsg('')}
            onChange={(e) => setEditing(e.target.value)}
            className="border focus:outline-0 px-2 py-1 rounded-sm"
          />
          <select
          onFocus={()=>setErrorMsg('')}
            className="border focus:outline-0 px-2 py-1 rounded-sm"
            value={setStatus}
            onChange={(e) => setSetStatus(e.target.value)}
          >
            <option value="in-progress">In-Progress</option>
            <option value="pending">Pending</option>
            <option value="done">Done</option>
          </select>
          <select
          onFocus={()=>setErrorMsg('')}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="border focus:outline-0 px-2 py-1 rounded-sm"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.categoryname}
              </option>
            ))}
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
            className="bg-[#4B164C] py-1 rounded-sm text-white hover:cursor-pointer"
            onClick={handleUpdate}
          >
            Update
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default EditWork;
