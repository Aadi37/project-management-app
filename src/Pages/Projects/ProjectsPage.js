import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  onSnapshot,
  getDocs,
} from "firebase/firestore";
import { db } from "../../context/firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import AddProjectModal from "../../Component/AddProjectModal";

const ProjectPage = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [editProject, setEditProject] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const projectRef = collection(db, "projects");

  // Track Firebase Auth state
  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Real-time fetch of projects
  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = onSnapshot(projectRef, async (snapshot) => {
      const allProjects = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      // Generate slug if missing (for old projects)
      const batchUpdates = [];
      allProjects.forEach((p) => {
        if (!p.slug && p.projectName) {
          const slug = p.projectName.toLowerCase().replace(/\s+/g, "-");
          batchUpdates.push(updateDoc(doc(db, "projects", p.id), { slug }));
          p.slug = slug;
        }
      });
      if (batchUpdates.length) await Promise.all(batchUpdates);

      // Filter projects for current user
      const visibleProjects = allProjects.filter(
        (project) =>
          project.assignedUserEmail === currentUser.email ||
          project.createdByEmail === currentUser.email
      );

      setProjects(visibleProjects);
    });

    return () => unsubscribe();
  }, [currentUser]);

  const handleSaveProject = async (data) => {
    if (!currentUser) return;

    const slug = data.projectName.toLowerCase().replace(/\s+/g, "-");

    if (editProject) {
      await updateDoc(doc(db, "projects", editProject.id), {
        ...data,
        slug,
      });
    } else {
      await addDoc(projectRef, {
        ...data,
        createdAt: serverTimestamp(),
        createdByEmail: currentUser.email,
        slug,
      });
    }

    setIsOpen(false);
    setEditProject(null);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "projects", id));
  };

  if (loading) return <p>Loading user...</p>;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <button
          className={`btn-primary ${theme === "dark" ? "DarkBtn" : "LightBtn"}`}
          onClick={() => {
            setEditProject(null);
            setIsOpen(true);
          }}
        >
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <p>No projects available.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="p-4 border rounded cursor-pointer"
              onClick={() => project.slug && navigate(`/projects/${project.slug}`)}
            >
              <h4 className="font-semibold">{project.projectName}</h4>
              <p><strong>Assigned To:</strong> {project.assignedUser}</p>
              <p><strong>Priority:</strong> {project.priority}</p>
              <p><strong>Dates:</strong> {project.sdate} → {project.edate}</p>
              <p>{project.details}</p>

              <div className="flex gap-3 mt-3">
                <button
                  className="btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditProject(project);
                    setIsOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="btn-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(project.id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isOpen && (
        <AddProjectModal
          onClose={() => setIsOpen(false)}
          onSave={handleSaveProject}
          initialData={editProject}
        />
      )}
    </>
  );
};

export default ProjectPage;
