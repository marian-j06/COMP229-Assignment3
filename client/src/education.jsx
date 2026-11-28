import React from 'react';
// NEW: tools needed for the database section
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import auth from '../lib/auth-helper.js';
import { list } from '../qualification/api-qualification.js';
import DeleteQualification from '../qualification/DeleteQualification.jsx';

const education = [
    {
        institution: 'Centennial College',
        credential: 'Advanced Diploma, AI Software Engineering Technology',
        dates: 'Sept 2025 - Apr 2028',
        location: 'Toronto, ON',
        details: '4.0/4.5 GPA',
    },
];

const qualifications = [
    {
        institution: 'Codecademy',
        credential: 'Data and Programming Foundations for AI',
        dates: 'In Progress',
        location: 'Online'
    },
    {
        institution: 'Codecademy',
        credential: 'Python for Programmers',
        dates: 'February 2026',
        location: 'Online'
    },
];

function EntryList({ entries }) {
    return (
        <ul className="edu-list">
            {entries.map((entry) => (
                <li className="edu-entry" key={entry.credential}>
                    <div className="edu-header">
                        <h4 className="edu-credential">{entry.credential}</h4>
                        <span className="edu-dates">{entry.dates}</span>
                    </div>
                    <p className="edu-institution">
                        {entry.institution} &middot; {entry.location}
                    </p>
                    {entry.details && <p className="edu-details">{entry.details}</p>}
                </li>
            ))}
        </ul>
    );
}

export default function Education() {
    // NEW: stores the qualifications that come from the database
    const [dbQualifications, setDbQualifications] = useState([]);

    // NEW: true if the signed-in user is the Admin
    const isAdmin = auth.isAuthenticated()?.user?.role === 'Admin';

    // NEW: when the page opens, get all qualifications from the backend
    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;
        list(signal).then((data) => {
            if (!data) return; // the request was cancelled, so do nothing
            if (data.error) {
                console.log(data.error);
            } else {
                setDbQualifications(data);
            }
        });
        return function cleanup() {
            abortController.abort();
        };
    }, []);

    // NEW: after a delete, remove that qualification from the list on the page
    const removeQualification = (qualification) => {
        const updatedQualifications = [...dbQualifications];
        const index = updatedQualifications.indexOf(qualification);
        updatedQualifications.splice(index, 1);
        setDbQualifications(updatedQualifications);
    };

    return (
        <section className="education-page">
            <h3 className="edu-section-title">Educational Qualifications</h3>
            <EntryList entries={education} />

            <h3 className="edu-section-title">Professional Qualifications</h3>
            <EntryList entries={qualifications} />

            {/* NEW: qualifications from the database */}
            <h3 className="edu-section-title">More Qualifications</h3>

            {/* NEW: only the Admin sees the Add button */}
            {isAdmin && (
                <Link to="/education/new" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary">Add New Qualification</Button>
                </Link>
            )}

            {dbQualifications.length === 0 && <p>No qualifications in the database yet.</p>}

            <ul className="edu-list">
                {dbQualifications.map((qualification) => (
                    <li className="edu-entry" key={qualification._id}>
                        <div className="edu-header">
                            <h4 className="edu-credential">{qualification.title}</h4>
                            {qualification.completion && (
                                <span className="edu-dates">{qualification.completion.substring(0, 10)}</span>
                            )}
                        </div>
                        <p className="edu-institution">
                            {qualification.firstname} {qualification.lastname}
                            {qualification.email && <span> &middot; {qualification.email}</span>}
                        </p>
                        {qualification.description && (
                            <p className="edu-details">{qualification.description}</p>
                        )}
                        {/* NEW: only the Admin sees the Edit and Delete buttons */}
                        {isAdmin && (
                            <div>
                                <Link to={'/education/edit/' + qualification._id}>
                                    <IconButton aria-label="Edit" color="primary">
                                        <EditIcon />
                                    </IconButton>
                                </Link>
                                <DeleteQualification qualification={qualification} onRemove={removeQualification} />
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}