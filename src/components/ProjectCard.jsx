export default function ProjectCard({ Project, onDelete }) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            {/* Display project image if available */}
            {Project.image && (
                <img
                    src={Project.image}
                    alt={Project.name}
                    className="w-full h-48 object-cover rounded-md mb-4"
                />
            )}
            {/* Display project title */}
             <h3 className="text-xl font-bold mb-2">{Project.title}</h3>
            
            {/* Display project description */}
            <p className="text-gray-600 mb-4">{Project.description}</p>

            {/* Display project technologies */}
             <div className="flex flex-wrap gap-2 mb-4">
        {Project.technologies?.map((tech) => (
          <span key={tech} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
            {tech}
          </span>
        ))}
      </div>
        
        {/* Display delete button */}
        <button onClick={() => onDelete(Project.id)} 
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded"
        >
          Delete
        </button>
      </div>
    );

}   