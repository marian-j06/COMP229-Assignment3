import React from 'react';
// NEW: tools needed for the database section
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import auth from '../lib/auth-helper.js';
import { list } from '../project/api-project.js';
import DeleteProject from '../project/DeleteProject.jsx';

const projects = [
    {
        title: 'GradeBoost AI',
        image: '/projects/gradeboostAI.jpg',
        role: 'Worked with a team of 3 to write the SRS document for GradeBoost AI, a concept for an AI-assisted study tool.',
        outcome: "Delivered a complete SRS document defining the sytstem's ,scope, features, and requirements.",
    },
    {
        title: 'Real Estate Listings Website',
        image: '/projects/RealEstate.jpg',
        role: 'Designed and built a real estate listings website using HTML and CSS.',
        outcome: "Delivered a working multi-page example site showing how an agent's listing, could be organized and presented online.",
    },
    {
        title: 'Car Shop Database',
        image: '/projects/database.jpg',
        role: 'Designed and built a database for a car shop using Oracle SQL Developer. Personally created the tables, relationships, provided sample data, and wrote SQL queries to retrieve and report on shop information.',
        outcome: "Delivereed a working database that organizes the shop's records while answering common business questions through SQL queries.",
    },
];

export default function Project() {
    // NEW: stores the projects that come from the database
    const [dbProjects, setDbProjects] = useState([]);

    // NEW: true if the signed-in user is the Admin
    const isAdmin = auth.isAuthenticated()?.user?.role === 'Admin';

    // NEW: when the page opens, get all projects from the backend
    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        list(signal).then((data) => {
            if (!data) return; // the request was cancelled, so do nothing
            if (data.error) {
                console.log(data.error);
            } else {
                setDbProjects(data);
            }
        });
        return function cleanup() {
            abortController.abort();
        };
    }, []);

    // NEW: after a delete, remove that project from the list on the page
    const removeProject = (project) => {
        const updatedProjects = [...dbProjects];
        const index = updatedProjects.indexOf(project);
        updatedProjects.splice(index, 1);
        setDbProjects(updatedProjects);
    };

    return (
        <section className="projects-page">
            <h2>My Projects</h2>

            <p className="projects-intro">
                A few of the projects I've worked on, and what I did on each one.
            </p>

            <div className="project-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.title}>
                        <img
                            className="project-image"
                            src={project.image}
                            alt={`Screenshot of ${project.title}`}
                        />
                        <div className="project-body">
                            <h3>{project.title}</h3>
                            <p>
                                <strong>Role:</strong> {project.role}
                            </p>
                            <p>
                                <strong>Outcome:</strong> {project.outcome}
                            </p>
                        </div>
                    </article>
                ))}
            </div>

            {/* NEW: projects from the database */}
            <h2>More Projects</h2>

            {/* NEW: only the Admin sees the Add button */}
            {isAdmin && (
                <Link to="/project/new" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary">Add New Project</Button>
                </Link>
            )}

            {dbProjects.length === 0 && <p>No projects in the database yet.</p>}

            <div className="project-grid">
                {dbProjects.map((project) => (
                    <article className="project-card" key={project._id}>
                        <div className="project-body">
                            <h3>{project.title}</h3>
                            {project.description && <p>{project.description}</p>}
                            <p>
                                <strong>By:</strong> {project.firstname} {project.lastname}
                            </p>
                            {project.email && (
                                <p>
                                    <strong>Email:</strong> {project.email}
                                </p>
                            )}
                            {project.completion && (
                                <p>
                                    <strong>Completed:</strong> {project.completion.substring(0, 10)}
                                </p>
                            )}
                            {/* NEW: only the Admin sees the Edit and Delete buttons */}
                            {isAdmin && (
                                <div>
                                    <Link to={'/project/edit/' + project._id}>
                                        <IconButton aria-label="Edit" color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    </Link>
                                    <DeleteProject project={project} onRemove={removeProject} />
                                </div>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}