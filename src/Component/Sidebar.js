import Logo from "../Images/Logo.png"
import mainLogo from "../Images/mainLogo.png"
import { useTheme } from "../context/ThemeContext";
import { Link } from 'react-router-dom'
const Sidebar = () => {
    const { theme } = useTheme();
    return (
        <div className={`fixed left-0 top-0 w-[15%] sidebarwrapper p-3 h-screen ${theme === "dark" ? 'bg-dark' : 'bg-light'}`}>
            <aside>
                <ul>
                    <li className="mb-4">
                        <img src={theme === "dark" ? Logo : mainLogo} alt="Logo" loading="lazy" width={225} />
                    </li>
                    <li>
                        <div className="SidebarMenu">
                            <ul className="list-none">
                                <li className="mb-3">
                                    <Link to='/Dashboard'>Dashboard</Link>
                                </li>
                                <li className="mb-3">
                                    <Link to='/UserPage'>Users</Link>
                                </li>
                                <li className="mb-3">
                                    <Link to='/ProjectPage'>Projects</Link>
                                </li>
                               <li className="mb-3">
                                <Link to='/EmployeesPage'>Employees</Link>
                               </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </aside>
        </div>

    )
}
export default Sidebar;