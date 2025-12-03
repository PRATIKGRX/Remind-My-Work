import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuthContext } from "../contexts/AuthContext";
import CategoryDetail from "../components/CategoryDetail";
import AddForm from "../components/AddForm";
import CategoryAddform from "../components/CategoryAddform";
import EditCategory from "../components/EditCategory";
import EditWork from "../components/EditWork";
import { Layers2, Plus, Pencil, BadgeMinus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Navigate } from "react-router-dom";
const Home = () => {
  const { user } = useAuthContext();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [openCatergoryDetail, setOpenCatergoryDetail] = useState(false);
  const [works, setWorks] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openCategoryAdd, setOpenCategoryAdd] = useState(false);
  const [openEditCategory, setOpenEditCategory] = useState(false);
  const [openEditWork, setOpenEditWork] = useState(false);
  const [editableId, setEditableId] = useState(null);
  if(user?.aud!=='authenticated'){
    return <Navigate to={'/login'} replace/>
  }
  const fetchCategories = async () => {
    const { data, err } = await supabase
      .from("categories")
      .select("*")
      .eq("userid", user.id);
    if (err) {
      console.log(err);
    } else {
      setCategories(data);
    }
  };
  const fetchWorks = async () => {
    const { data, err } = await supabase.from("works").select("*");
    if (err) {
      console.log(err);
    } else {
      setWorks(data);
    }
  };
  const inProgressWorks = works.filter((w) => w.status === "in-progress");
  const pendingWorks = works.filter((w) => w.status === "pending");
  const completedWorks = works.filter((w) => w.status === "done");
  useEffect(() => {
    if (user) {
      fetchCategories();
      fetchWorks();
    }
  }, [user]);
  const handleDeleteWorks = async (id) => {
    const { err } = await supabase.from("works").delete().eq("id", id);
    if (err) {
      console.log(err);
    } else {
      fetchWorks();
    }
  };
  const handleDeleteCategory = async (id) => {
    const { data: categoryDeleted, error: categoryError } = await supabase
      .from("categories")
      .delete()
      .eq("id", id);
    if (categoryError) {
      console.log(categoryError);
    } else {
      fetchCategories();
    }
    const { data: worksDeleted, error: worksError } = await supabase
      .from("works")
      .delete()
      .eq("categoryid", id);
    if (worksError) {
      console.log(worksError);
    } else {
      fetchWorks();
    }
  };
  const parent={
    hidden:{},
    show:{
      transition:{
        staggerChildren:0.4,
      },
    },
  };
  const children={
    hidden:{x:-100,opacity:0},
    show:{x:0,opacity:100,transition:{duration:0.3}},
  }
  const updateLocalWorks = (id, newStatus) => {
  setWorks(prev => prev.map(w => (String(w.id) === String(id) ? { ...w, status: newStatus } : w)));
};
  return (
    <div className="bg-[#F8E7F6] min-h-screen">
      <div className="w-full flex items-center gap-4 justify-center px-2 sm:px-10 py-4">
        {/* <input
          type="text"
          placeholder="search your tasks"
          className="flex-1 border p-1 px-4 rounded-sm"
        /> */}
        <button
          onClick={() => setOpenAdd(true)}
          className="border py-1 w-full rounded-sm hover:cursor-pointer"
        >
          Add Task
        </button>
      </div>
      <div className="px-2 sm:px-10">
        <p className="text-4xl flex items-center gap-4">
          <Layers2 size={30} />
          Categories
        </p>
        <div className="grid grid-cols-4 gap-4 py-2">
          <AnimatePresence>

          {categories.map((cat) => (
            <motion.div
            layout
            initial={{scale:0.5,opacity:0}}
            animate={{scale:1,opacity:100}}
           exit={{scale:0.5,opacity:0}}
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setOpenCatergoryDetail(true);
              }}
              className="w-full h-50 shadow-xl transition-shadow duration-300 hover:shadow-[2px_2px_12px_4px_rgba(0,0,0,0.4)] rounded-xl flex flex-col gap-2 p-4 text-xl bg-[#DD88CF] hover:cursor-pointer relative group"
            >
              <p>{cat.categoryname}</p>
              <p className="text-sm text-black/80">{cat.categorydesc}</p>
              <button
                className="absolute top-4 group-hover:opacity-100 opacity-0 hover:bg-white/50 px-2 py-1 rounded-lg transition-all duration-300 right-4 flex gap-1 text-sm  items-center"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenEditCategory(true);
                  setSelectedCategory(cat.id);
                }}
              >
                <Pencil size={12} />
                Edit
              </button>
              <button
                className="absolute bottom-4 group-hover:opacity-100 opacity-0 right-4 hover:bg-red-400/50 px-2 py-1 rounded-lg transition-all duration-300 flex gap-1 text-sm items-center"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteCategory(cat.id);
                }}
              >
                <BadgeMinus size={12} />
                Delete
              </button>
            </motion.div>
          ))}
          
          <motion.button
          layout
            onClick={() => setOpenCategoryAdd(true)}
            className="w-full h-50  rounded-xl flex items-center justify-center text-xl hover:cursor-pointer shadow-xl transition-shadow duration-300 hover:shadow-[2px_2px_12px_4px_rgba(0,0,0,0.4)] bg-[#DD88CF]"
          >
            <Plus size={50} /> Category
          </motion.button>
          </AnimatePresence>
        </div>
      </div>
      <motion.div variants={parent} initial="hidden" animate="show" className="grid grid-cols-3 gap-4 p-2 sm:p-10">
        <motion.div variants={children} className="bg-[#DD88CF] p-2 sm:p-4 rounded-xl flex flex-col gap-4">
          <p>inprogress</p>
          <div className="flex flex-col gap-2">
            <AnimatePresence>

            {inProgressWorks.map((w) => {
              const category = categories.find((c) => c.id === w.categoryid);
              return (
                <motion.div key={w.id} initial={{opacity:0,scale:0.5}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.5}} className="bg-white sm:p-3 p-2 rounded-sm">
                  <p>{w.work}</p>
                  <p>Category: {category ? category.categoryname : "no"}</p>
                  <div className="flex w-full justify-between text-sm">
                    <button
                      onClick={() => {
                        setOpenEditWork(true);
                        setEditableId(w.id);
                      }}
                    >
                      edit
                    </button>
                    <button onClick={() => handleDeleteWorks(w.id)}>
                      Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          </div>
        </motion.div>
        <motion.div variants={children} className="bg-[#DD88CF] p-4 rounded-xl flex flex-col gap-4">
          <p>Late</p>
          <div className="flex flex-col gap-2">
            <AnimatePresence>

            {pendingWorks.map((w) => {
              const category = categories.find((c) => c.id === w.categoryid);
              return (
                <motion.div initial={{opacity:0,scale:0.5}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.5}} key={w.id} className="bg-white sm:p-3 p-2 rounded-sm">
                  <p>{w.work}</p>
                  <p>Category: {category ? category.categoryname : "no"}</p>
                  <div className="flex w-full justify-between text-sm">
                    <button
                      onClick={() => {
                        setOpenEditWork(true);
                        setEditableId(w.id);
                      }}
                    >
                      edit
                    </button>
                    <button onClick={() => handleDeleteWorks(w.id)}>
                      Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          </div>
        </motion.div>
        <motion.div variants={children} className="bg-[#DD88CF] p-4 rounded-xl flex flex-col gap-4">
          <p>done</p>
          <div className="flex flex-col gap-2">
            <AnimatePresence>
            {completedWorks.map((w) => {
              const category = categories.find((c) => c.id === w.categoryid);
              return (
                <motion.div key={w.id} initial={{opacity:0,scale:0.5}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.5}} className="bg-white sm:p-3 p-2 rounded-sm">
                  <p>{w.work}</p>
                  <p>Category: {category ? category.categoryname : "no"}</p>
                  <div className="flex w-full justify-between text-sm">
                    <button
                      onClick={() => {
                        setOpenEditWork(true);
                        setEditableId(w.id);
                      }}
                    >
                      edit
                    </button>
                    <button onClick={() => handleDeleteWorks(w.id)}>
                      Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
      {openCatergoryDetail && (
        <CategoryDetail
          data={works.filter((w) => w.categoryid === selectedCategory)}
          selectedCategory={selectedCategory}
          fetchCategories={fetchCategories}
          fetchWorks={fetchWorks}
          setOpenCatergoryDetail={setOpenCatergoryDetail}
          openCatergoryDetail={openCatergoryDetail}
          handleDeleteWorks={handleDeleteWorks}
          editableId={editableId}
          updateLocalWorks={updateLocalWorks}
          setEditableId={setEditableId}
          openEditWork={openEditWork}
          setOpenEditWork={setOpenEditWork}
          categories={categories}
          works={works}
        />
      )}
      {openAdd && (
        <AddForm
          setOpenAdd={setOpenAdd}
          fetchCategories={fetchCategories}
          fetchWorks={fetchWorks}
          categories={categories}
        />
      )}
      {openCategoryAdd && (
        <CategoryAddform
          fetchCategories={fetchCategories}
          setOpenCategoryAdd={setOpenCategoryAdd}
          fetchWorks={fetchWorks}
        />
      )}
      {openEditCategory && (
        <EditCategory
          selectedCategory={selectedCategory}
          setOpenEditCategory={setOpenEditCategory}
          fetchCategories={fetchCategories}
        />
      )}
      {openEditWork && (
        <EditWork
          setOpenEditWork={setOpenEditWork}
          works={works}
          categories={categories}
          editableId={editableId}
          fetchWorks={fetchWorks}
        />
      )}
    </div>
  );
};

export default Home;
