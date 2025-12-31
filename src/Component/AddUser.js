import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";

import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../context/firebase";

const AddUser = () => {
  const { theme } = useTheme();

  const [popup, setPopup] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
  });

  const [users, setUsers] = useState([]);

  /* -------------------- Handlers -------------------- */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openCreatePopup = () => {
    resetForm();
    setPopup(true);
  };

  const openEditPopup = (user) => {
    setIsEdit(true);
    setSelectedUserId(user.id);
    setFormData({
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });
    setPopup(true);
  };
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "users", id));
      fetchUsers(); // refresh list
    } catch (error) {
      console.error("Delete error:", error);
    }
  };


  /* -------------------- Firestore -------------------- */

  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, "users"));
    const usersList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setUsers(usersList);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await updateDoc(doc(db, "users", selectedUserId), {
          ...formData,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, "users"), {
          ...formData,
          createdAt: serverTimestamp(),
        });
      }

      resetForm();
      fetchUsers();
    } catch (error) {
      console.error("Firestore error:", error);
    }
  };

  const resetForm = () => {
    setFormData({ fullName: "", email: "", role: "" });
    setPopup(false);
    setIsEdit(false);
    setSelectedUserId(null);
  };

  /* -------------------- Effects -------------------- */

  useEffect(() => {
    fetchUsers();
  }, []);

  /* -------------------- UI -------------------- */

  return (
    <>
      <div className="container m-auto">
        <div className="row">
          <div className="BreadCrumb flex items-center justify-between">
            <div className="BreadCrumbWrap">
              <Link to="/Dashboard">Dashboard</Link>
              <span> | </span>
              <span>User</span>
            </div>

            <button
              onClick={openCreatePopup}
              className={`cursor-pointer btn-primary btn ${theme === "dark" ? "DarkBtn" : "LightBtn"
                }`}
            >
              Add User
            </button>
          </div>

          {/* Users List */}
          <div className="userList mt-6">
            <h3>Users</h3>
            <div className="overflow-x-auto mt-6">
              <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead
                  className={`${theme === "dark"
                      ? "bg-gray-800 text-gray-200"
                      : "bg-gray-100 text-gray-700"
                    }`}
                >
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">
                      Role
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody
                  className={`divide-y ${theme === "dark"
                      ? "divide-gray-700 bg-gray-900 text-gray-200"
                      : "divide-gray-200 bg-white text-gray-700"
                    }`}
                >
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    >
                      <td className="px-6 py-4 font-medium">
                        {user.fullName}
                      </td>

                      <td className="px-6 py-4">
                        {user.email}
                      </td>

                      <td className="px-6 py-4">
                        <span
  className={`px-3 py-1 rounded-full text-xs font-semibold
    ${user.role?.toLowerCase() === "admin"
      ? "bg-purple-100 text-purple-700"
      : "bg-blue-100 text-blue-700"}
  `}
>
  {user.role || "N/A"}
</span>

                      </td>

                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => openEditPopup(user)}
                            className="cursor-pointer px-4 py-1.5 text-sm rounded-md bg-indigo-500 text-white hover:bg-indigo-600 transition"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(user.id)}
                            className="cursor-pointer px-4 py-1.5 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Popup */}
      {popup && (
        <div
          className={`popupModel fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${theme === "dark" ? "Darkpopup" : "Lightopup"
            }`}
        >
          <div className="UserPopup">
            <div className="modelHeader flex items-center justify-between">
              <h4>{isEdit ? "Update User" : "Create New User"}</h4>
              <span className="cursor-pointer" onClick={resetForm}>
                <IoMdClose />

              </span>
            </div>

            <form className="modelBody" onSubmit={handleSubmit}>
              <div className="formControl">
                <label className="formLabel mb-2 block">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="InputText focus:outline-none focus:ring-0 focus:border-transparent"
                />
              </div>

              <div className="formControl mt-3">
                <label className="formLabel mb-2 block">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="InputText focus:outline-none focus:ring-0 focus:border-transparent"
                />
              </div>

              <div className="formControl mt-3">
                <label className="formLabel mb-2 block">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="form-select focus:outline-none focus:ring-0 focus:border-transparent"
                >
                  <option value='' disabled>Select Role</option>
                  <option value="Admin">Admin</option>
                  <option value="HR">HR</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Tester">Tester</option>
                </select>
              </div>

              <div className="formControl my-5">
                <button type="submit" className="btn-primary cursor-pointer">
                  {isEdit ? "Update User" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AddUser;
