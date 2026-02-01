'use client'

import { Box, Typography, Container, Grid, Chip, Stack, useTheme } from '@mui/material'
import { motion } from 'framer-motion'

function About() {
    const skills = ["React", "Next.js", "Material UI", "TypeScript"]
    const theme = useTheme()

    return (
        <Box
        id='about'
        component="section"
        sx={{
            width: '100%',
            py: { xs: 10, md: 15 },
            bgcolor: theme.palette.background.default,
        }}
        >
        <Container maxWidth="lg">
            <Grid container spacing={6} alignItems="center">
            
            <Grid size={{xs:12,md:5}}>
                <Box
                component={motion.div}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                sx={{
                    position: 'relative',
                    p: 4,
                    borderRadius: 4,
                    bgcolor: theme.palette.primary.main ,
                    color: 'white',
                    boxShadow: '0 20px 40px rgba(25, 118, 210, 0.15)',
                }}
                >
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
                    2026
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, textTransform: 'uppercase', tracking: 1 }}>
                    The Journey So Far
                </Typography>
                <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Mena Analytics</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>Front-end Internship</Typography>
                </Box>
                </Box>
            </Grid>

            <Grid size={{xs:12,md:7}}>
                <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                >
                <Typography 
                    variant="overline" 
                    sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 2 }}
                >
                    About Me
                </Typography>
                
                <Typography 
                    variant="h3" 
                    sx={{ fontWeight: 800, mt: 1, mb: 3, color: theme.palette.text.primary, lineHeight: 1.2 }}
                >
                    Turning ideas into <strong style={{color:'#3b82f6'}}>clean,</strong> usable web interfaces
                </Typography>

                <Typography 
                    variant="body1" 
                    sx={{ color: 'text.secondary', fontSize: '1.1rem', lineHeight: 1.8, mb: 4 }}
                >
                    Hi! I’m Samia, a passionate Front-end Developer currently gaining hands-on experience as an intern at <strong>Mena Analytics</strong>. 
                    I specialize in building interactive interfaces where data meets design, ensuring complex insights are not just seen, but understood.
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {skills.map((skill) => (
                    <Chip 
                        key={skill} 
                        label={skill} 
                        variant="outlined" 
                        sx={{ 
                            fontWeight: 600, 
                            borderRadius: '8px',
                            borderColor: 'rgba(25, 118, 210, 0.2)',
                            '&:hover': { bgcolor: 'primary.light', color: 'white' }
                        }} 
                    />
                    ))}
                </Stack>
                </Box>
            </Grid>

            </Grid>
        </Container>
        </Box>
    )
    }

export default About