import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { AutoAwesome } from '@mui/icons-material';

interface MockPageProps {
  title: string;
}

export const MockPage: React.FC<MockPageProps> = ({ title }) => {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          width: '100%',
          p: { xs: 3, sm: 5 },
          textAlign: 'center',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: 'none',
          borderRadius: 3,
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              backgroundColor: 'primary.glow',
              border: '1px solid',
              borderColor: 'primary.light',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.main',
              mx: 'auto',
              mb: 3,
            }}
          >
            <AutoAwesome sx={{ fontSize: 28 }} />
          </Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 1.5,
              fontSize: { xs: '24px', md: '30px' },
              letterSpacing: '-0.5px',
            }}
          >
            {title} Modules
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '14.5px', lineHeight: 1.6 }}>
            The redesigned <strong>{title}</strong> page has been configured to align with the modern CAVA design system. Pure SaaS aesthetics, premium educational focus, and zero gaming clutters.
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: 'primary.main',
              color: '#ffffff',
              borderRadius: '6px',
              px: 4,
              py: 1.2,
              fontWeight: 700,
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            }}
          >
            Request Full API Integration
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};
