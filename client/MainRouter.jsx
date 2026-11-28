import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './src/about'
import Contact from './src/contact'
import Education from './src/education'
import Project from './src/project'
import Services from './src/services'

import Layout from './components/Layout'
// NEW: Assignment 3 pages
import Signup from './user/Signup.jsx'
import Signin from './lib/Signin.jsx'
import PrivateRoute from './lib/PrivateRoute.jsx'
import NewProject from './project/NewProject.jsx'
import EditProject from './project/EditProject.jsx'
import NewQualification from './qualification/NewQualification.jsx'
import EditQualification from './qualification/EditQualification.jsx'
import Messages from './contact/Messages.jsx'
import EditContact from './contact/EditContact.jsx'
const MainRouter = () => {
return (<div>
<Layout/>
    <Routes>
    <Route exact path="/" element={<Home />} />
    <Route exact path="/about" element={<About />} />
    <Route exact path="/education" element={<Education />} />
    <Route exact path="/project" element={<Project />} />
    <Route exact path="/services" element={<Services />} />
    <Route exact path="/contact" element={<Contact />} />

    {/* NEW: sign up and sign in pages */}
    <Route path="/signup" element={<Signup />} />
    <Route path="/signin" element={<Signin />} />

    {/* NEW: Admin pages - PrivateRoute means you must be signed in to open them */}
    <Route path="/project/new" element={<PrivateRoute><NewProject /></PrivateRoute>} />
    <Route path="/project/edit/:projectId" element={<PrivateRoute><EditProject /></PrivateRoute>} />
    <Route path="/education/new" element={<PrivateRoute><NewQualification /></PrivateRoute>} />
    <Route path="/education/edit/:qualificationId" element={<PrivateRoute><EditQualification /></PrivateRoute>} />
    <Route path="/messages" element={<PrivateRoute><Messages /></PrivateRoute>} />
    <Route path="/contact/edit/:contactId" element={<PrivateRoute><EditContact /></PrivateRoute>} />
</Routes>
</div>
)
}
export default MainRouter