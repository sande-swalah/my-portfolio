import React, { useState, useCallback, useMemo } from 'react';
import styles from './styles/App.module.css';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';

/**
 * Main App Component
 * Manages the state for projects and search filtering
 * Demonstrates proper state management at the nearest parent component
 */
function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'My personal Platform',
      description: 'A modern e-commerce platform built with React and Node.js featuring a dynamic shopping cart and payment integration.',
      category: 'Web Development',
    
    },
    {
      id: 2,
      title: 'Mobile App Design',
      description: 'UI/UX design for a fitness tracking mobile application with an intuitive interface and smooth user experience.',
      category: 'Design',
      
    },
    
    {
      id: 4,
      title: 'Data Analytics Dashboard',
      description: 'Interactive dashboard for real-time data visualization and business intelligence analysis.',
      category: 'Web Development',
      
    },
    
    
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Handle adding a new project
   * Uses useCallback to memoize and prevent unnecessary re-renders
   */
  const handleAddProject = useCallback((newProject) => {
    const projectWithId = {
      ...newProject,
      id: Math.max(...projects.map(p => p.id), 0) + 1,
    };
    setProjects(prevProjects => [projectWithId, ...prevProjects]);
  }, [projects]);

  /**
   * Handle search input changes
   * Uses useCallback to memoize the function
   */
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  /**
   * Filter projects based on search term
   * Uses useMemo to prevent unnecessary filtering on every render
   */
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const searchLower = searchTerm.toLowerCase();
      return (
        project.title.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.category.toLowerCase().includes(searchLower)
      );
    });
  }, [projects, searchTerm]);

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Add New Project</h2>
            <ProjectForm onAddProject={handleAddProject} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Search Projects</h2>
            <SearchBar value={searchTerm} onChange={handleSearch} />
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              Portfolio
              {searchTerm && ` - Results for "${searchTerm}"`}
            </h2>
            <ProjectList projects={filteredProjects} />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
