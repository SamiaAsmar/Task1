'use client'
    import {
    Box, Container, Typography, Grid, Paper,
    Stack, Button, IconButton, useTheme
    } from "@mui/material";
    import { Mail, Send, MessageSquare, Sparkles } from "lucide-react";
    import { motion } from "framer-motion"
    import { SocialFactory, SocialType } from "../SocialLinks/socialFactory";
import { useData } from "@/app/context/DataContext";


    export default function ContactSection() {
    const theme = useTheme()
    const {myEmail} = useData()
    const socials: { type: SocialType; url: string }[] = [
    { type: 'linkedin', url: 'https://linkedin.com/in/samia-asmar-52014431a/' },
    { type: 'github', url: 'https://github.com/SamiaAsmar' },
];

    return (
        <Box id="contact" sx={{ py: { xs: 5, md: 10 } }}>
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
                    >
                    Email Me
                </Button>
                    
                    <Stack direction="row" spacing={1}>
                    {socials.map((social, index) => {
                    const strategy = SocialFactory.create(social.type, social.url);
                    return (
                        <IconButton key={index} href={strategy.getLink()} target="_blank">
                        {strategy.icon}
                        </IconButton>
                    );
                    })}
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
                }} />

                <Paper elevation={0}>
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

                    <Box>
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
