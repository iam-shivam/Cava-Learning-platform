import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Box,
  Container,
} from '@mui/material';
import {
  Feed,
  LibraryBooks,
  SportsEsports,
  Videocam,
  Psychology,
  TrendingUp,
  Language,
  Notifications,
  Apps,
} from '@mui/icons-material';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  themeMode: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  themeMode,
  toggleTheme,
}) => {
  const navItems = [
    { label: 'Feed', id: 'feed', icon: <Feed sx={{ fontSize: 20 }} /> },
    { label: 'Courses', id: 'courses', icon: <LibraryBooks sx={{ fontSize: 20 }} /> },
    { label: 'Quest', id: 'quest', icon: <SportsEsports sx={{ fontSize: 20 }} /> },
    { label: 'Events', id: 'events', icon: <Videocam sx={{ fontSize: 20 }} /> },
    { label: 'Sidz AI', id: 'sidz-ai', icon: <Psychology sx={{ fontSize: 20 }} /> },
    { label: 'Level Up', id: 'level-up', icon: <TrendingUp sx={{ fontSize: 20 }} /> },
    { label: 'Universe', id: 'universe', icon: <Language sx={{ fontSize: 20 }} /> },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 72,
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          {/* Logo Section */}
          <Box
            onClick={() => setCurrentTab('home')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '8px',
                backgroundColor: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '20px',
                boxShadow: '0 4px 10px rgba(108, 99, 255, 0.2)',
              }}
            >
              C
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                letterSpacing: '-0.5px',
                display: { xs: 'none', sm: 'block' },
                fontSize: '18px',
              }}
            >
              CAVA
            </Typography>
          </Box>

          {/* Navigation Links Center */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              height: 72,
              gap: { xs: 0.5, sm: 1.5, md: 2.5 },
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <Box
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.8,
                    cursor: 'pointer',
                    px: { xs: 1, sm: 1.5 },
                    height: '100%',
                    position: 'relative',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: 'primary.main',
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '3px',
                      backgroundColor: 'primary.main',
                      borderRadius: '3px 3px 0 0',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'bottom center',
                      transition: 'transform 0.2s ease-in-out',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', opacity: isActive ? 1 : 0.8 }}>
                    {item.icon}
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: isActive ? 700 : 500,
                      fontSize: { xs: '12px', sm: '13px', md: '14px' },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          {/* Actions Right */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.8, sm: 1.5 } }}>
            <IconButton
              size="small"
              onClick={toggleTheme}
              sx={{
                width: 36,
                height: 36,
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '8px',
              }}
            >
              {themeMode === 'light' ? '🌙' : '☀️'}
            </IconButton>

            <IconButton
              size="small"
              sx={{
                width: 36,
                height: 36,
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '8px',
                display: { xs: 'none', sm: 'inline-flex' },
              }}
            >
              <Apps sx={{ fontSize: 20 }} />
            </IconButton>

            <IconButton
              size="small"
              sx={{
                width: 36,
                height: 36,
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '8px',
              }}
            >
              <Badge
                badgeContent={8}
                color="error"
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: 9,
                    height: 15,
                    minWidth: 15,
                    backgroundColor: '#FF4D4F',
                  },
                }}
              >
                <Notifications sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>

            <Avatar
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
              onClick={() => setCurrentTab('contact')}
              sx={{
                width: 36,
                height: 36,
                cursor: 'pointer',
                border: '2px solid',
                borderColor: 'primary.main',
              }}
            />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};
