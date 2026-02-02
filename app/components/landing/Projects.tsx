'use client'

import { Box, Container, Typography, Grid, Paper, Chip, Stack, Button, useTheme } from "@mui/material"
import { Github } from "lucide-react"
import { motion } from "framer-motion"

    const PROJECTS = [
    {
        title: "Fashion Shop Database Project",
        description: "Educational MySQL project simulating a fashion e-commerce backend with users, products, orders, and payments.",
        tech: ["MySQL", "TypeScript", "SQL Queries", "Database Design"],
        githubLink: "https://github.com/SamiaAsmar/DataBase_project"
    },
    {
        title: "Student Collaboration Web",
        description: "Web app for students to share slides, tools, and questions, simplifying academic collaboration.",
        tech: ["Html", "CSS", "Java Script" , "PHP"],
        githubLink: "https://github.com/SamiaAsmar/Web_Project"
    },
    {
        title: "HopeConnect API",
        description: "HopeConnect is a backend API connecting orphans in Gaza with donors, sponsors, volunteers, and orphanages.",
        tech: ["Java", "SpringBoot", "Postman"],
        githubLink: "https://github.com/SamiaAsmar/HopeConnect"
    },
    {
        title: "Sweet Management System",
        description: "A software system to streamline operations and manage products, inventory, and sales for sweet shops.",
        tech: ["Java", "Cucumber", "TDD"],
        githubLink: "https://github.com/SweetOrganization2024/Sweet_mgt_System"
    },
    {
        title: "Simulated Annealing for Graph Coloring",
        description: "A GUI-based project using Simulated Annealing to solve the Graph Coloring Problem efficiently.",
        tech: ["Java (NetBeans)"],
        githubLink: "https://github.com/SamiaAsmar/Simulated-Annealing-for-Graph-Coloring"
    },
    {
        title: "InvoLinker",
        description: "A web and mobile application to simplify and streamline invoice and purchase order management, reducing manual errors and improving workflow efficiency.",
        tech: ["React", "Next Js", "MUI"],
        githubLink: "https://github.com/invoLinker/Frontend_GP"
    }
    ];

    const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
    };

    const staggerContainer = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15 },
    },
    };

    export default function ProjectsSection() {
    const theme = useTheme()


    return (
        <Box id="projects" sx={{ py: { xs: 5, md: 10 } }}>
        <Container maxWidth="lg">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}>
            <Stack spacing={2} alignItems="center" textAlign="center" sx={{ mb: 8 }}>
                <Typography variant="overline" sx={{ color: theme.palette.primary.main, fontWeight: 700, letterSpacing: 2 }}>
                MY WORK
                </Typography>

                <Typography
                variant="h3"
                sx={{ 
                    fontWeight: 800, 
                    color: theme.palette.text.primary, 
                    fontSize: { xs: "2rem", md: "2.75rem" },
                    maxWidth: "700px"
                }}
                >
                Building digital products with <span style={{ color: theme.palette.primary.main }}>focus and passion</span>
                </Typography>
            </Stack>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            style={{ display: 'flex', flexDirection: 'column', width: '100%' }}
            >
            <Grid container spacing={4}>
                {PROJECTS.map((project, index) => (
                <Grid size={{xs:12 ,sm:6 ,lg:4}} key={index} sx={{ display: "flex" }}>
                    <motion.div variants={fadeUp} transition={{ duration: 0.4 }} style={{ width: "100%" , display:'flex' }}>
                    <Paper elevation={0} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: theme.palette.text.primary , flexGrow: 1 }}>
                            {project.title}
                        </Typography>

                        <Typography variant="body2" sx={{ color: theme.palette.text.secondary, lineHeight: 1.6, mb: 3, flexGrow: 1 }}>
                            {project.description}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}>
                            {project.tech.map((tech) => (
                            <Chip
                                key={tech}
                                label={tech}
                                size="small"
                                sx={{
                                fontSize: "0.7rem",
                                }}
                            />
                            ))}
                        </Stack>

                        <Stack direction="row" spacing={2}>
                            <Button
                            size="small"
                            variant="contained"
                            disableElevation
                            component="a"
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            startIcon={<Github size={16} />}
                            >
                            View Code
                            </Button>
                        </Stack>
                        </Box>
                    </Paper>
                    </motion.div>
                </Grid>
                ))}
            </Grid>
            </motion.div>
        </Container>
        </Box>
    );
    }
