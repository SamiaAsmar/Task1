'use client'
import { Box, Button, Drawer, IconButton, List, ListItemButton, useTheme } from '@mui/material'
import { useState } from 'react'
import { TextAlignJustify } from 'lucide-react'

    function Navigation() {
    const [open, setOpen] = useState(false)
    const theme = useTheme()
    
    const links = [
        { href: '#home', label: 'Home'},
        { href: '#about', label: 'About' },
        { href: '#skills', label:'Skills' },
        { href: '#projects', label:'Projects' },
        { href: '#contact', label: 'Contact'}
    ]
    return (
        <Box
        sx={{
            position:'sticky',
            top: 0,
            zIndex: 1100,
            width: '100%',
            minHeight: '10dvh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            px: 2,
            bgcolor:theme.palette.background.default
        }}
        >
        <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 1 }}>
            {links.map(link => (
            <Button
                key={link.href}
                href={link.href}
                sx={{  fontWeight: 800 , color: theme.palette.primary.main}}
            >
                {link.label}
            </Button>
            ))}
        </Box>

        <IconButton
            sx={{ display: { xs: 'flex', lg: 'none' }, ml: 'auto' }}
            onClick={() => setOpen(true)}
        >
            <TextAlignJustify />
        </IconButton>

        <Drawer anchor='right' open={open} onClose={() => setOpen(false)}>
            <List sx={{ width: 250 }}>
            {links.map(link => (
                <ListItemButton key={link.href} onClick={() => setOpen(false)}>
                {link.label}
                </ListItemButton>
            ))}
            </List>
        </Drawer>
        </Box>
    )
    }

    export default Navigation
