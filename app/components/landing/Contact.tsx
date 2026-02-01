'use client'

    import {
    Box, Container, Typography, Grid, Paper,
    Stack, Button, IconButton, useTheme
    } from "@mui/material";
    import { Mail, Linkedin, Github, Send, MessageSquare, Sparkles } from "lucide-react";
    import { motion } from "framer-motion";

    export default function ContactSection() {
    const theme = useTheme()
    const myEmail = "asmarsamia2003@gmail.com"

    return (
        <Box id="contact" sx={{ py: { xs: 10, md: 15 }, bgcolor: theme.palette.background.default }}>
        <Container maxWidth="lg">
            <Grid container spacing={5} alignItems="center">

            <Grid size={{xs:12,sm:6}}>
                <Box>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Sparkles size={18} color={theme.palette.primary.main} />
                    <Typography
                    variant="overline"
                    sx={{ color: theme.palette.primary.main, fontWeight: 700, letterSpacing: 1.5 }}
                    >
                    Available for new projects
                    </Typography>
                </Stack>

                <Typography
                    variant="h2"
                    sx={{ 
                    fontWeight: 900, 
                    mb: 3, 
                    color: theme.palette.text.primary,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    lineHeight: 1.1
                    }}
                >
                    Let’s talk about <br />
                    <span style={{ 
                    background: 'linear-gradient(90deg, #1976d2, #64b5f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                    }}>your next big idea.</span>
                </Typography>

                <Typography
                    variant="body1"
                    sx={{ color: 'text.secondary', fontSize: "1.2rem", mb: 5, maxWidth: '90%' }}
                >
                    Whether you have a question, a project idea, or just want to discuss Front-end development, I am always ready to connect.
                </Typography>

                <Stack direction="row" spacing={2}>
                    <Button
                    component="a"
                    href={`mailto:${myEmail}`}
                    variant="contained"
                    startIcon={<Mail size={20} />}
                    sx={{
                        borderRadius: '50px',
                        px: 4,
                        py: 1.5,
                        textTransform: 'none',
                        fontWeight: 700,
                        boxShadow: '0 10px 20px rgba(25, 118, 210, 0.2)',
                    }}
                    >
                    Email Me
                    </Button>
                    
                    <Stack direction="row" spacing={1}>
                    {[
                        { icon: <Linkedin size={22} />, link: "https://linkedin.com/in/samia-asmar-52014431a/" },
                        { icon: <Github size={22} />, link: "https://github.com/SamiaAsmar" }
                    ].map((social, index) => (
                        <IconButton
                        key={index}
                        href={social.link}
                        target="_blank"
                        sx={{
                            border: '1px solid #E2E8F0',
                            borderRadius: '50%',
                            p: 1.5,
                            transition: '0.3s',
                            '&:hover': { bgcolor: '#000', color: '#fff', transform: 'translateY(-3px)' }
                        }}
                        >
                        {social.icon}
                        </IconButton>
                    ))}
                    </Stack>
                </Stack>
                </Box>
            </Grid>

            <Grid size={{xs:12,sm:6}}>
                <Box
                component={motion.div}
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                sx={{ position: 'relative' }}
                >
                <Box sx={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 150,
                    height: 150,
                    bgcolor: 'primary.light',
                    borderRadius: '50%',
                    filter: 'blur(60px)',
                    opacity: 0.3,
                    zIndex: 0
                }} />

                <Paper
                    elevation={0}
                    sx={{
                    p: 5,
                    borderRadius: "40px",
                    border: '1px solid #E2E8F0',
                    background: theme.palette.background.default,
                    backdropFilter: 'blur(10px)',
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: '0 30px 60px rgba(0,0,0,0.05)'
                    }}
                >
                    <Stack spacing={4}>
                    <Box >
                        <MessageSquare size={40} color={theme.palette.primary.main} />
                        <Typography variant="h5" sx={{ fontWeight: 800, mt: 2 , color:theme.palette.text.primary}}>
                        Quick Message
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        The fastest way to reach out is via email or LinkedIn.
                        </Typography>
                    </Box>

                    <Box 
                        sx={{ 
                        p: 3, 
                        bgcolor: theme.palette.background.default, 
                        borderRadius: '24px',
                        border: '1px dashed #CBD5E1'
                        }}
                    >
                        <Typography variant="subtitle2" sx={{ color: 'text.primary', fontWeight: 700, mb: 0.5 }}>
                        Direct Email
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        {myEmail}
                        </Typography>
                    </Box>

                    <Button
                        fullWidth
                        variant="outlined"
                        href="https://www.linkedin.com/in/samia-asmar-52014431a/"
                        target="_blank"
                        endIcon={<Send size={18} />}
                        sx={{
                        borderRadius: '16px',
                        py: 2,
                        textTransform: 'none',
                        fontWeight: 700,
                        borderWidth: '2px',
                        '&:hover': { borderWidth: '2px' }
                        }}
                    >
                        Message on LinkedIn
                    </Button>
                    </Stack>
                </Paper>
                </Box>
            </Grid>

            </Grid>
        </Container>
        </Box>
    );
    }