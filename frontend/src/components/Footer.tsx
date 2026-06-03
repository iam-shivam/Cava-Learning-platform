import React from 'react';
import { Box, Container, Typography, Link, IconButton } from '@mui/material';
import { Twitter, LinkedIn, GitHub, YouTube } from '@mui/icons-material';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'divider',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        {/* Replaced Grid with Box layout */}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, justifyContent: 'space-between' }}>
          {/* Logo and About column */}
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 40%' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '6px',
                  backgroundColor: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '16px',
                }}
              >
                C
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.5px' }}>
                CAVA
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 300, lineHeight: 1.6 }}>
              A premium, modern educational platform offering expert-led courses, challenges, and memberships to accelerate your career.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton size="small" color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                <GitHub fontSize="small" />
              </IconButton>
              <IconButton size="small" color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                <YouTube fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          {/* Links Column 1 */}
          <Box sx={{ flex: { xs: '1 1 45%', md: '1 1 25%' } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Company
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                About Us
              </Link>
              <Link
                component="button"
                onClick={() => setCurrentTab('courses')}
                color="text.secondary"
                variant="body2"
                sx={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Courses
              </Link>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Pricing Plan
              </Link>
              <Link
                component="button"
                onClick={() => setCurrentTab('contact')}
                color="text.secondary"
                variant="body2"
                sx={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  '&:hover': { color: 'primary.main' },
                }}
              >
                Contact
              </Link>
            </Box>
          </Box>

          {/* Links Column 2 */}
          <Box sx={{ flex: { xs: '1 1 45%', md: '1 1 25%' } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Resources
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Blog
              </Link>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Help Center
              </Link>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Privacy Policy
              </Link>
              <Link href="#" color="text.secondary" variant="body2" sx={{ '&:hover': { color: 'primary.main' } }}>
                Terms & Conditions
              </Link>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: '1px solid',
            borderColor: 'divider',
            mt: 6,
            pt: 3,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} CAVA Learning Platform. All rights reserved.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Designed for professional growth.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
