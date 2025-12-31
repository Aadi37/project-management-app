import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../../context/firebase";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;

      const q = query(collection(db, "projects"), where("slug", "==", slug));
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const docData = snapshot.docs[0].data();
        setProject({ id: snapshot.docs[0].id, ...docData });
        setEditData(docData);
      } else {
        setProject(null);
      }
    };

    fetchProject();
  }, [slug]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!project) return;
    const docRef = doc(db, "projects", project.id);
    await updateDoc(docRef, editData);
    setProject(editData);
    alert("Project updated!");
  };

  if (!project) return <p>Loading project...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{project.projectName}</h2>

      <div className="mb-4">
        <label className="block font-semibold">Assigned User</label>
        <input
          type="text"
          name="assignedUser"
          value={editData.assignedUser || ""}
          onChange={handleChange}
          className="InputText w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Priority</label>
        <input
          type="text"
          name="priority"
          value={editData.priority || ""}
          onChange={handleChange}
          className="InputText w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Start Date</label>
        <input
          type="date"
          name="sdate"
          value={editData.sdate || ""}
          onChange={handleChange}
          className="InputText w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">End Date</label>
        <input
          type="date"
          name="edate"
          value={editData.edate || ""}
          onChange={handleChange}
          className="InputText w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Details</label>
        <textarea
          name="details"
          value={editData.details || ""}
          onChange={handleChange}
          rows="5"
          className="InputText w-full"
        />
      </div>

      <button className="btn-primary" onClick={handleSave}>
        Save Changes
      </button>
    </div>
  );
};

export default ProjectDetailPage;
