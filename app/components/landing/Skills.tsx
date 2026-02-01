'use client'

import { Box, Typography, Container, Grid, Paper, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import CodeIcon from '@mui/icons-material/Code'
import StorageIcon from '@mui/icons-material/Storage'
import ColorLensIcon from '@mui/icons-material/ColorLens'
import PsychologyIcon from '@mui/icons-material/Psychology'

    const containerVariants = {
    hidden: {},
    show: {
        transition: {
        staggerChildren: 0.2,
        },
    },
    }
    const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
    }

function Skills() {

    const theme = useTheme()
    const skillCategories = [
        {
            title: "Frontend Core",
            icon: <CodeIcon color="primary" />,
            skills: ["React", "Next.js", "TypeScript", "HTML5/CSS3"],
            description: "Building scalable, type-safe client-side applications."
        },
        {
            title: "Data & UI",
            icon: <StorageIcon color="primary" />,
            skills: ["Material UI" , "Tailwind CSS"],
            description: "Visualizing complex analytics with interactive components."
        },
        {
            title: "Design Systems",
            icon: <ColorLensIcon color="primary" />,
            skills: ["Figma", "Responsive Design", "SaaS UX", "Accessibility"],
            description: "Crafting pixel-perfect, user-centric interfaces."
        },
        {
            title:'Soft Skills',
            icon:<PsychologyIcon color="primary" />,
            skills:["Problem Solving","Technical Writing","Teamwork","Fast Learning"],
            description: "Effective communication, teamwork, and adaptability in fast-paced environments."

        }
    ];

    return (
        <Box id="skills" sx={{ py: 15, bgcolor: theme.palette.background.default }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography 
                        variant="overline" 
                        sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 2 }}
                    >
                        My Stack
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, mt: 1, color: theme.palette.text.primary }}>
                        The tools I use to build <br /> 
                        <span style={{ color: theme.palette.primary.main }}>high-performance</span> web apps.
                    </Typography>
                </Box>

                    <Grid
                    container
                    spacing={4}
                    component={motion.div}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    >

                    {skillCategories.map((category, index) => (
                        <Grid size={{xs:12,md:3}} key={index}>
                            <Paper
                                component={motion.div}
                                whileHover={{ y: -5 }}
                                variants={cardVariants}
                                sx={{
                                    p: 4,
                                    height: '100%',
                                    borderRadius: 4,
                                    border: '1px solid #9ca3af',
                                    boxShadow: 'none',
                                    bgcolor:theme.palette.background.default,
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 8px 16px rgba(0,0,0,0.08)',
                                        borderColor: 'primary.light'
                                    }
                                }}
                            >
                                <Box sx={{ mb: 2 }}>{category.icon}</Box>
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                    {category.title}
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                                    {category.description}
                                </Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                    {category.skills.map((skill) => (
                                        <Box
                                            key={skill}
                                            sx={{
                                                px: 1.5,
                                                py: 0.5,
                                                borderRadius: 1,
                                                bgcolor: theme.palette.background.default,
                                                color: 'primary.main',
                                                fontSize: '0.75rem',
                                                fontWeight: 600
                                            }}
                                        >
                                            {skill}
                                        </Box>
                                    ))}
                                </Box>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    )
}

export default Skills