import { X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import AddFormByCategory from "./AddFormByCategory";
import EditWork from "./EditWork";

const CategoryDetail = ({
  data,
  setOpenCatergoryDetail,
  selectedCategory,
  fetchWorks,
  handleDeleteWorks,
  editableId,
  openEditWork,
  setEditableId,
  setOpenEditWork,
  categories,
  works,
}) => {
  const [selectedCategoryData, setSelectedCategoryData] = useState(null);
  const [openAddWork, setOpenAddWork] = useState(false);

  useEffect(() => {
    const fetchSelectedCategory = async () => {
      const { data: categoryData, err } = await supabase
        .from("categories")
        .select("*")
        .eq("id", selectedCategory)
        .single();
      if (err) console.log(err);
      else setSelectedCategoryData(categoryData);
    };
    fetchSelectedCategory();
  }, [selectedCategory]);

  // Divide works into 3 groups
  const pending = data?.filter((w) => w.status === "pending") || [];
  const inProgress = data?.filter((w) => w.status === "in-progress") || [];
  const done = data?.filter((w) => w.status === "done") || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 100 }}
      className="fixed top-0 left-0 h-screen w-screen bg-[#F5F5F5] overflow-y-auto"
    >
      <div className="relative p-2 sm:p-10 flex flex-col gap-4">
        {/* Close button */}
        <div
          onClick={() => setOpenCatergoryDetail(false)}
          className="absolute top-4 right-10 hover:cursor-pointer"
        >
          <X size={20} />
        </div>

        {/* Title */}
        <motion.p
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 100 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-semibold"
        >
          {selectedCategoryData?.categoryname || "Loading..."}
        </motion.p>

        {/* Add Work */}
        <div>
          <button
            onClick={() => setOpenAddWork(true)}
            className="bg-[#4B164C] text-white border py-2 px-4 rounded-lg hover:cursor-pointer"
          >
            Add a Work
          </button>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

          {/* Pending */}
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">Pending</h2>
            <div className="flex flex-col gap-3">
              {pending.map((work) => (
                <div
                  key={work.id}
                  className="bg-[#F8E7F6] rounded-md p-3 shadow-sm"
                >
                  <p className="font-semibold">{work.work}</p>
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => {
                        setEditableId(work.id);
                        setOpenEditWork(true);
                      }}
                      className="px-2 py-1 bg-blue-600 text-white rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteWorks(work.id)}
                      className="px-2 py-1 bg-red-600 text-white rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">In Progress</h2>
            <div className="flex flex-col gap-3">
              {inProgress.map((work) => (
                <div
                  key={work.id}
                  className="bg-[#F8E7F6] rounded-md p-3 shadow-sm"
                >
                  <p className="font-semibold">{work.work}</p>
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => {
                        setEditableId(work.id);
                        setOpenEditWork(true);
                      }}
                      className="px-2 py-1 bg-blue-600 text-white rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteWorks(work.id)}
                      className="px-2 py-1 bg-red-600 text-white rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Done */}
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">Done</h2>
            <div className="flex flex-col gap-3">
              {done.map((work) => (
                <div
                  key={work.id}
                  className="bg-[#F8E7F6] rounded-md p-3 shadow-sm"
                >
                  <p className="font-semibold">{work.work}</p>
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => {
                        setEditableId(work.id);
                        setOpenEditWork(true);
                      }}
                      className="px-2 py-1 bg-blue-600 text-white rounded text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteWorks(work.id)}
                      className="px-2 py-1 bg-red-600 text-white rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Add Work Form */}
      {openAddWork && (
        <AddFormByCategory
          selectedCategory={selectedCategory}
          setOpenAddWork={setOpenAddWork}
          fetchWorks={fetchWorks}
        />
      )}

      {/* Edit Work Form */}
      {openEditWork && (
        <EditWork
          setOpenEditWork={setOpenEditWork}
          categories={categories}
          editableId={editableId}
          works={works}
          fetchWorks={fetchWorks}
        />
      )}
    </motion.div>
  );
};

export default CategoryDetail;
