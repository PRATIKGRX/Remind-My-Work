import { Routes,Route } from "react-router-dom";
import MainLayout from "./pages/MainLayout";
import Login from "./pages/Login";
import Home from "./pages/Home";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainLayout/>}>
        <Route index element={<Home/>}/>
        </Route>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </div>
  )
}

export default App