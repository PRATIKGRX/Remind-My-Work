import { Outlet } from "react-router-dom";
import Header from "../components/Header";
// import SideBar from "../components/SideBar";
const MailLayout = () => {
  return (
    <div>
      <nav>
        <Header />
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MailLayout;
