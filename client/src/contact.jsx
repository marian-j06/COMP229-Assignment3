// contact.jsx
// Contact Me page

import React from 'react';
import { useNavigate } from 'react-router-dom';
// NEW: useState for state management, and create() to save the message in the database
import { useState } from 'react';
import { create } from '../contact/api-contact.js';

// List of contact details shown in the panel.
// Items with an "href" are clickable links.
const contactDetails = [
    { label: 'Name', value: 'Jason Mariano' },
    { label: 'Email', value: 'jasonmariano92206@gmail.com', href: 'mailto:jasonmariano92206@gmail.com' }, 
    { label: 'Phone', value: '(647) 615-4185', href: 'tel:+16476154185' }, 
    { label: 'Location', value: 'Toronto, ON, Canada' },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/your-profile',            
        href: 'https://www.linkedin.com/in/your-profile', 
    },
    {
        label: 'GitHub',
        value: 'github.com/marian-j06',
        href: 'https://github.com/marian-j06',
    },
];

export default function Contact() {
    // useNavigate gives us a function to send the user to another page
    const navigate = useNavigate();

    // NEW: state - stores everything the user types in the form
    const [values, setValues] = useState({
        firstname: '',
        lastname: '',
        contactNumber: '',
        email: '',
        message: '',
        error: '',
    });

    // NEW: updates the state every time the user types
    const handleChange = (name) => (event) => {
        setValues({ ...values, [name]: event.target.value });
    };

    // Runs when the user clicks "Send Message"
    function handleSubmit(event) {
        event.preventDefault(); // stop the browser from reloading the page

        // NEW: get what the user typed from the state
        const contactInfo = {
            firstname: values.firstname,
            lastname: values.lastname,
            contactNumber: values.contactNumber,
            email: values.email,
            message: values.message,
        };

        // Capture the submitted information (visible in the browser console)
        console.log('Contact form submitted:', contactInfo);

        // NEW: send the message to the backend so it is saved in MongoDB
        create(contactInfo).then((data) => {
            if (data.error) {
                // NEW: show the error under the form
                setValues({ ...values, error: data.error });
            } else {
                alert('Thank you, ' + contactInfo.firstname + '! Your message has been received.');

                // Redirect back to the Home page (required by the assignment)
                navigate('/');
            }
        });
    }

    return (
        <section className="contact-page">
            <h2>Contact Me</h2>

            <p className="contact-intro">
                Feel free to reach out about school projects, freelance work, or
                opportunities &mdash; I'm happy to hear from you.
            </p>

            {/* Contact information panel */}
            <div className="contact-panel">
                <h3 className="contact-panel-title">Contact Information</h3>

                <dl className="contact-list">
                    {contactDetails.map((detail) => (
                        <div className="contact-row" key={detail.label}>
                            <dt>{detail.label}</dt>
                            <dd>
                                {/* If the detail has a link, show it as a clickable link; otherwise show plain text */}
                                {detail.href ? (
                                    <a
                                        href={detail.href}
                                        // Website links (http...) open in a new tab; email and phone links do not
                                        target={detail.href.startsWith('http') ? '_blank' : undefined}
                                        rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    >
                                        {detail.value}
                                    </a>
                                ) : (
                                    detail.value
                                )}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Contact form */}
            {/* NEW: each input shows the value from state and updates state when typed in */}
            <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="contact-panel-title">Send Me a Message</h3>

                {/* First and last name side by side */}
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="firstname">First Name</label>
                        <input id="firstname" name="firstname" type="text" value={values.firstname} onChange={handleChange('firstname')} required />
                    </div>

                    <div className="form-field">
                        <label htmlFor="lastname">Last Name</label>
                        <input id="lastname" name="lastname" type="text" value={values.lastname} onChange={handleChange('lastname')} required />
                    </div>
                </div>

                <div className="form-field">
                    <label htmlFor="contactNumber">Contact Number</label>
                    <input id="contactNumber" name="contactNumber" type="tel" value={values.contactNumber} onChange={handleChange('contactNumber')} />
                </div>

                <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" value={values.email} onChange={handleChange('email')} required />
                </div>

                <div className="form-field">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange('message')} required />
                </div>

                {/* NEW: shows an error if saving failed */}
                {values.error && <p style={{ color: 'red' }}>{values.error}</p>}

                <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
        </section>
    );
}