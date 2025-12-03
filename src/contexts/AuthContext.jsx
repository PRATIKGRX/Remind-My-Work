import { createContext, useContext, useState ,useEffect} from "react";
import { supabase } from "../supabaseClient";
const AuthContext = createContext();
export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(()=>{
    const loadUser=async ()=>{
      const{data:{user}}=await supabase.auth.getUser();
      setUser(user);
    };
    loadUser();
    const {data:listener}=supabase.auth.onAuthStateChange((_event,session)=>{
      setUser(session?.user||null);
    });
    return ()=>listener.subscription.unsubscribe();
  },[]);
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuthContext = () => useContext(AuthContext);
