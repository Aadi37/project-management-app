import { useNavigate } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  return (
    <div
      className="border p-4 rounded cursor-pointer hover:shadow"
      onClick={() => navigate(`/projects/${project.id}`)}
    >
      <h3 className="font-semibold">{project.name}</h3>
      <p className="text-sm text-gray-500">{project.description}</p>
    </div>
  );
};

export default ProjectCard;
