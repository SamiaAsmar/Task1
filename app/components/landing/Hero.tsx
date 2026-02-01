'use client'

import { Box, Typography, Container, useTheme } from '@mui/material'
import Image from 'next/image'
import logo from '../../../public/Typing-bro-2.svg'
import { motion, Variants } from 'framer-motion'

function Hero() {
    const theme = useTheme()

    const fadeUp: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" } 
        }
    }

    const imageAnimation: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: { 
            opacity: 1, 
            scale: 1,
            transition: { duration: 1, delay: 0.2 } 
        },
        floating: {
            y: [0, -15, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    }

    return (
        <Box
            component="section"
            id="home"
            sx={{
                width: '100%',
                minHeight: '90dvh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                background: theme.palette.background.default,
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column-reverse', md: 'row' },
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: { xs: 6, md: 2 },
                    }}
                >
                    <Box 
                        component={motion.div}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        sx={{ maxWidth: { xs: '100%', md: '540px' }, textAlign: { xs: 'center', md: 'left' } }}
                    >
                        <Box
                            sx={{
                                display: 'inline-block',
                                px: 2,
                                py: 0.5,
                                mb: 3,
                                borderRadius: '100px',
                                bgcolor: 'primary.main',
                                color: '#fff',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                letterSpacing: '1px',
                                textTransform: 'uppercase',
                                boxShadow: '0px 4px 10px rgba(25, 118, 210, 0.2)',
                            }}
                        >
                            Internship · Mena Analytics
                        </Box>

                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                mb: 2,
                                letterSpacing: '-0.03em',
                                color: theme.palette.text.primary,
                                fontSize: { xs: '2.5rem', md: '3.75rem' },
                                lineHeight: 1.1,
                            }}
                        >
                            Hi, I’m <span style={{ color: theme.palette.primary.main }}>Samia.</span>
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{
                                fontSize: '1.15rem',
                                lineHeight: 1.7,
                                color: 'text.secondary',
                                mb: 4,
                            }}
                        >
                            Starting my journey as a <strong>Front-end Developer</strong>. 
                            Building the future of data visualization with the team at 
                            <span style={{ color: theme.palette.text.primary, fontWeight: 600 }}> Mena Analytics</span>.
                        </Typography>
                    </Box>

                    <Box
                        component={motion.div}
                        initial="hidden"
                        animate={["visible", "floating"]}
                        variants={imageAnimation}
                        sx={{ 
                            width: { xs: '100%', sm: '80%', md: '45%' },
                            position: 'relative',
                            display: 'flex',
                            justifyContent: 'center'
                        }}
                    >
                        <Box 
                            sx={{
                                position: 'absolute',
                                width: '80%',
                                height: '80%',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0) 70%)',
                                zIndex: 0,
                                filter: 'blur(40px)'
                            }}
                        />
                        <Image
                            src={logo}
                            alt="Samia Developer Illustration"
                            width={500}
                            height={450}
                            priority
                            style={{ 
                                width: '100%', 
                                height: 'auto', 
                                position: 'relative', 
                                zIndex: 1 
                            }}
                        />
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}

export default Hero