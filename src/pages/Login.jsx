import { useState } from "react";
import { useAuthContext } from "../contexts/AuthContext";
import { supabase } from "../supabaseClient";
import { Navigate } from "react-router-dom";
import { motion } from "motion/react";
import loginBg from "../assets/loginBg.jpg";

const Login = () => {
  const { user, setUser } = useAuthContext();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("admin@gmail.com");
  const [userPassword, setUserPassword] = useState("admin1234");
  const handleLogin = async () => {
    const { data, err } = await supabase.auth.signInWithPassword({
      email: userEmail,
      password: userPassword,
    });
    if (err) {
      console.log(err);
    }
  };

  if (user?.aud === "authenticated") {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div
        style={{ backgroundImage: `url(${loginBg})` }}
        className="fixed top-0 left-0 h-screen w-screen bg-cover bg-center"
      >
        <div className="h-full w-full flex justify-center items-center backdrop-blur-xs px-20 text-white">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 100 }}
            transition={{ duration: 1 }}
            className="grid grid-cols-[60%_1fr] gap-10 p-15 bg-black/50 border border-white/20 shadow-[5px_5px_40px_10px_rgb(0,0,0)]"
          >
            <div className="flex flex-col gap-8">
              <p className="text-4xl font-bold">Welcome!</p>
              <p className="text-2xl">Remind My Work</p>
              <p className="text-lg text-white/80">
                This is the Showcase of Remind My Work, where you can add your
                works here and track the status freely. Right now, I blocked the
                Sign Up Option but you can log in with admin@gmail.com and
                admin1234 to test the website.
              </p>
              <div>
                <motion.button whileHover={{scale:1.021}} transition={{duration:0.2}} className="px-6 py-2 bg-[#F25912] rounded-4xl hover:cursor-pointer">
                  Follow Me
                </motion.button>
              </div>
            </div>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 100 }}
              transition={{ duration: 1 }}
              className="flex flex-col gap-2 p-4 border bg-white/15 border-white/30 rounded-2xl"
            >
              <p className="text-center text-xl font-semibold">Login</p>
              <label htmlFor="username" className="flex flex-col gap-1">
                User Name
                <input
                  id="username"
                  type="text"
                  value={userName}
                  className="bg-white/30 pl-5 py-1 rounded-2xl focus:outline-0"
                  onChange={(e) => setUserName(e.target.value)}
                />
              </label>
              <label htmlFor="useremail" className="flex flex-col gap-1">
                Email
                <input
                  id="useremail"
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="bg-white/30 pl-5 py-1 rounded-2xl focus:outline-0"
                />
              </label>
              <label htmlFor="userpass" className="flex flex-col gap-1">
                Password
                <input
                  id="userpass"
                  type="password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  className="bg-white/30 pl-5 py-1 rounded-2xl focus:outline-0"
                />
              </label>
              <motion.button whileHover={{scale:1.021}} transition={{duration:0.2}}
                onClick={handleLogin}
                className=" py-1 bg-[#F25912] rounded-4xl hover:cursor-pointer mt-6"
              >
                Log In
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Login;
