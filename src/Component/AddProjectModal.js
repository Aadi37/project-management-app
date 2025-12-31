import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useTheme } from "../context/ThemeContext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../context/firebase";
import emailjs from "@emailjs/browser";

const AddProjectModal = ({ onClose, onSave, initialData }) => {
  const { theme } = useTheme();

  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    projectName: "",
    details: "",
    assignedUserId: "",
    assignedUser: "",
    assignedUserEmail: "",
    priority: "",
    sdate: "",
    edate: "",
  });

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setUsers(list);
    };
    fetchUsers();
  }, []);

  // Prefill form for edit
  useEffect(() => {
    if (initialData && users.length) {
      const matchedUser = users.find((u) => u.fullName === initialData.assignedUser);
      setFormData({
        ...initialData,
        assignedUserId: matchedUser?.id || "",
        assignedUserEmail: matchedUser?.email || "",
      });
    }
  }, [initialData, users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      createdAt: initialData?.createdAt || new Date(),
    });

    // Send email to assigned user
    if (formData.assignedUserEmail) {
      emailjs
        .send(
          "service_2d22o19",
          "template_gvt2if2",
          {
            to_email: formData.assignedUserEmail,
            assigned_user: formData.assignedUser,
            project_name: formData.projectName,
            priority: formData.priority,
            start_date: formData.sdate,
            end_date: formData.edate,
            details: formData.details,
          },
          "axCkLzr9-G6jwywoq"
        )
        .then(() => console.log("✅ Email sent"))
        .catch((err) => console.error("❌ EmailJS error:", err));
    }

    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div
        className={`fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 popupModel ${
          theme === "dark" ? "Darkpopup" : "Lightopup"
        }`}
      >
        <div className="UserPopup">
          <div className="modelHeader flex items-center justify-between">
            <h4 className="text-lg font-semibold">
              {initialData ? "Edit Project" : "Add Project"}
            </h4>
            <span className="cursor-pointer text-xl" onClick={onClose}>
              <IoMdClose />
            </span>
          </div>

          <form className="modelBody mt-4" onSubmit={handleSubmit}>
            <div className="formControl mb-4">
              <label className="formLabel mb-2 block">Project Name</label>
              <input
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={handleChange}
                className="InputText w-full"
                required
              />
            </div>

            <div className="flex gap-5">
              <div className="formControl mb-4 flex-1/2">
                <label className="formLabel mb-2 block">Assign To</label>
                <select
                  value={formData.assignedUserId}
                  onChange={(e) => {
                    const user = users.find((u) => u.id === e.target.value);
                    setFormData((prev) => ({
                      ...prev,
                      assignedUserId: user.id,
                      assignedUser: user.fullName,
                      assignedUserEmail: user.email,
                    }));
                  }}
                  className="form-select"
                  required
                >
                  <option value="" disabled>Select Employee</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>{user.fullName}</option>
                  ))}
                </select>
              </div>

              <div className="formControl mb-4 flex-1/2">
                <label className="formLabel mb-2 block">Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="" disabled>Select Priority</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>
            </div>

            <div className="flex gap-5">
              <input
                type="date"
                name="sdate"
                value={formData.sdate}
                onChange={handleChange}
                className="InputText w-full"
                required
              />
              <input
                type="date"
                name="edate"
                value={formData.edate}
                onChange={handleChange}
                className="InputText w-full"
                required
              />
            </div>

            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows="3"
              className="InputText w-full mt-4"
            />

            <div className="text-right mt-4">
              <button type="submit" className="btn-primary">Save</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProjectModal;
