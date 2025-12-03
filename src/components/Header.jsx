import { supabase } from "../supabaseClient";
import { useAuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut,LogIn } from "lucide-react";
import { motion } from "motion/react";
const Header = () => {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const handleLogout = async () => {
    const { err } = await supabase.auth.signOut();
    if (err) {
      console.log(err);
    }
  };
  return (
    <motion.div initial={{y:-100}} animate={{y:0}} transition={{duration:0.6}} className="h-12 sm:h-16 bg-[#4B164C] text-white flex w-full justify-between sm:px-10 p-2 items-center">
      <p className="text-2xl">Hello! </p>
      {user?.id ? (
        <button onClick={handleLogout} className="flex gap-2 hover:cursor-pointer items-center">
          <LogOut size={20} />
          <span className="sm:block hidden">LogOut</span>
        </button>
      ) : (
        <button onClick={() => navigate("/login")} className="flex gap-2 hover:cursor-pointer items-center"><LogIn size={20}/><span className="sm:block hidden">Login</span></button>
      )}
    </motion.div>
  );
};

export default Header;
