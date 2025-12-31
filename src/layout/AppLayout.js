import Sidebar from "../Component/Sidebar";
import Header from "../Component/Header";
import ThemeToggle from "../Component/ThemeToggle";
import { Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const AppLayout = () => {
      const { theme } = useTheme();
  
  return (
    <div className="MainBody min-h-screen">
      <Sidebar />
      <div className="pageContainer ml-[15%]">
        <header className={ `top-0 left-[15%] py-5 w-[100%] ${theme === "dark" ? 'bg-dark' : 'bg-light'}`}>
     <Header />
        </header>
        <main className="p-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
