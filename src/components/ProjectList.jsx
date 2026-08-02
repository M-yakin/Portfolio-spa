import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects, onDelete }) {
    if (projects.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No projects found.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
                <ProjectCard 
                key={project.id} Project={project} onDelete={onDelete} />
            ))}
        </div>
    );
}