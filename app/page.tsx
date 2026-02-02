import React from 'react'
import Navigation from './components/navigation/Navigation'
import Hero from './components/landing/Hero'
import { Box } from '@mui/material'
import About from './components/landing/About'
import Skills from './components/landing/Skills'
import ContactSection from './components/landing/Contact'
import ProjectsSection from './components/landing/Projects'

function page() {
  return (
    <Box>
    <Navigation/>
    <Hero/>
    <About/>
    <Skills/>
    <ProjectsSection/>
    <ContactSection/>
    </Box>
  )
}
export default page
