import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import {
  Email,
  Phone,
  LocationOn,
  Twitter,
  LinkedIn,
  GitHub,
  YouTube,
} from '@mui/icons-material';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Box sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '32px', md: '44px' },
            fontWeight: 800,
            mb: 1.5,
            letterSpacing: '-1px',
          }}
        >
          Get in Touch
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 550, mx: 'auto', fontSize: '15px' }}>
          Have questions about memberships, courses, or need support? Drop us a message, and our team will get back to you shortly.
        </Typography>
      </Box>

      {/* Replaced Grid container with Box flex layout */}
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 5 }}>
        {/* Left Side: Contact Form */}
        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58%' } }}>
          <Card
            sx={{
              p: { xs: 2.5, sm: 4 },
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: 'none',
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Typography variant="h5" sx={{ fontWeight: 750, mb: 3.5, fontSize: '20px' }}>
                Send us a Message
              </Typography>
              {submitted ? (
                <Box
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    backgroundColor: 'rgba(34, 197, 94, 0.08)',
                    border: '1px solid',
                    borderColor: '#22C55E',
                    color: '#15803d',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                    Message Sent Successfully!
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: '13px' }}>
                    Thank you for reaching out. We will respond to you within 24 hours.
                  </Typography>
                </Box>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Replaced Grid container with Box CSS grid */}
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                    <Box sx={{ gridColumn: 'span 1' }}>
                      <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        required
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ gridColumn: 'span 1' }}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        required
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        name="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={handleChange}
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                      <TextField
                        fullWidth
                        label="Your Message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        multiline
                        rows={4}
                        variant="outlined"
                      />
                    </Box>
                    <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2' } }}>
                      <Button
                        type="submit"
                        variant="contained"
                        sx={{
                          backgroundColor: 'primary.main',
                          color: '#ffffff',
                          px: 4,
                          py: 1.4,
                          fontWeight: 700,
                          borderRadius: '6px',
                          '&:hover': {
                            backgroundColor: 'primary.dark',
                          },
                        }}
                      >
                        Submit Message
                      </Button>
                    </Box>
                  </Box>
                </form>
              )}
            </CardContent>
          </Card>
        </Box>

        {/* Right Side: Contact Details */}
        <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 42%' } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              height: '100%',
              justifyContent: 'center',
              pl: { xs: 0, md: 4 },
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 750, mb: 1, fontSize: '20px' }}>
              Contact Details
            </Typography>

            {/* Email item */}
            <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              >
                <Email sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                  Email Support
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '13.5px' }}>
                  support@cava-learning.com
                </Typography>
              </Box>
            </Box>

            {/* Phone item */}
            <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              >
                <Phone sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                  Phone Call Support
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '13.5px' }}>
                  +91 98765 43210 (Mon-Fri, 9am - 6pm IST)
                </Typography>
              </Box>
            </Box>

            {/* Address item */}
            <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              >
                <LocationOn sx={{ fontSize: 22 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                  Global Head Office
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                  Cava Edu-Tech Hub, 4th Floor, Phase-2<br />
                  Tech-Park Road, Bangalore, KA, India - 560103
                </Typography>
              </Box>
            </Box>

            {/* Social links */}
            <Box sx={{ pt: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                Follow us on Social Media
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <IconButton color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                  <Twitter />
                </IconButton>
                <IconButton color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                  <LinkedIn />
                </IconButton>
                <IconButton color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                  <GitHub />
                </IconButton>
                <IconButton color="inherit" sx={{ border: '1px solid', borderColor: 'divider', color: 'text.secondary' }}>
                  <YouTube />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
