import { useState } from "react" ;

export default function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    technologies:"",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newProject = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      image: formData.image,
      technologies: formData.technologies.split(",").map((tech) => tech.trim()).filter((tech) => tech !== ""),
    };
    onAddProject(newProject);

    setFormData({
      title: "",
      description: "",
      image:"",
      technologies: ""
    });
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg mb-8">
      <h2 className="text-2xl font-bold mb-4">Add New Project</h2>

    <form onSubmit={handleSubmit} className="space-y-4">
      {/*title input*/}
      <div>
        <label className="block text-sm font-medium mb-1">Project Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g.,E-commerce platform"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>


      {/* Description input */}
      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the project"
          rows="3"
          required
          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" 
        />
      </div>

      {/* Image URL input */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Image URL</label>
        <input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="e.g., https://example.com/image.jpg"
          required
          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Technologies input */}
      <div>
        <label className="block text-sm font-medium mb-1">Technologies (comma-separated)</label>
        <input
          type="text"
          name="technologies"
          value={formData.technologies}
          onChange={handleChange}
          placeholder="e.g., React, Node.js, MongoDB"
          required
          className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Add Project
      </button>
    </form>
  </div>
  );
}   