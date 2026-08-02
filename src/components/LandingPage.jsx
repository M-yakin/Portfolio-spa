// src/pages/LandingPage.jsx
import { useState } from 'react';
import ProjectForm from '../components/ProjectForm';
import SearchBar from '../components/SearchBar';
import ProjectList from '../components/ProjectList';

export default function LandingPage() {
  // Sample initial projects
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack online store with payment integration',
      image: 'https://via.placeholder.com/300x200?text=E-Commerce',
      technologies: ['React', 'Node.js', 'MongoDB'],
    },
    {
      id: 2,
      title: 'Task Manager App',
      description: 'Collaborative task management tool',
      image: 'https://via.placeholder.com/300x200?text=Task+Manager',
      technologies: ['React', 'Firebase'],
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Real-time weather data visualization',
      image: 'https://via.placeholder.com/300x200?text=Weather',
      technologies: ['React', 'API', 'Tailwind'],
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Filter projects based on search
  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add new project
  const handleAddProject = (newProject) => {
    setProjects(prev => [newProject, ...prev]);
  };

  // Delete project
  const handleDeleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Portfolio</h1>
          <p className="text-gray-600">Showcase your best work</p>
        </div>

        {/* Form to add projects */}
        <ProjectForm onAddProject={handleAddProject} />

        {/* Search bar */}
        <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />

        {/* Project list */}
        <ProjectList projects={filteredProjects} onDelete={handleDeleteProject} />
      </div>
    </div>
  );
}