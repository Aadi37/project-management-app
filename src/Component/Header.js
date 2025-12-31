import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../context/firebase";
const Header = () => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (!user) return null;
  return (
    <div className="container px-5">
      <div className="row">
        <div className="headerElement">
          <ul>
            <li>
              <div className="flex items-center gap-4">
                <div>
                  <img
                    src={user.photoURL}
                    alt="profile"
                    className="w-9 h-9 rounded-full"
                  />

                </div>
                <div>
                  <div>
                    <span>{user.displayName}</span>
                  </div>
                  <div>
                    <button
                      onClick={handleLogout}
                      className=""
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
export default Header;