import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Typography, 
  Paper, 
  Grid, 
  Box,
  Skeleton,
  Alert,
  Avatar,
  Divider,
  Button
} from '@mui/material';
import { User, Activity, Clock, ShieldCheck, Mail, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function UserDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const username = sessionStorage.getItem('user');
  const password = sessionStorage.getItem('password');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/api/user/profile', {
          auth: { username: username || '', password: password || '' }
        });
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username, password]);

  return (
    <Box>
      <Box sx={{ mb: '32px' }}>
        <Typography variant="h5" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <User size={28} color="var(--primary)" /> Profile Overview
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: '32px' }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '24px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              textAlign: 'center',
              bgcolor: 'white'
            }}
          >
            <Avatar 
              sx={{ 
                width: 80, 
                height: 80, 
                mx: 'auto', 
                mb: 2, 
                bgcolor: 'var(--primary)',
                fontSize: '2rem'
              }}
            >
              {username?.substring(0, 1).toUpperCase()}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{username}</Typography>
            <Typography variant="body2" sx={{ color: 'var(--text-light)', mb: 3 }}>
              Standard User Policy Active
            </Typography>
            
            <Divider sx={{ mb: 3 }} />
            
            <Box sx={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'var(--text-light)' }}>
                <Mail size={16} />
                <Typography sx={{ fontSize: '0.85rem' }}>{username}@example.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'var(--text-light)' }}>
                <MapPin size={16} />
                <Typography sx={{ fontSize: '0.85rem' }}>San Francisco, CA</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '24px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              bgcolor: 'white'
            }}
          >
            <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1 }}>
                <ShieldCheck size={18} color="var(--success)" /> Identity Profile Data
              </Typography>
              <Button size="small" variant="text" sx={{ textTransform: 'none', fontSize: '0.75rem' }} startIcon={<Activity size={14} />}>
                Refresh API
              </Button>
            </Box>
            
            <Box sx={{ flexGrow: 1, position: 'relative' }}>
              {loading ? (
                <Skeleton variant="rectangular" height="100%" sx={{ borderRadius: '4px' }} />
              ) : (
                <Box 
                  sx={{ 
                    p: 2, 
                    bgcolor: '#f8fafc', 
                    border: '1px solid var(--border)', 
                    borderRadius: '4px',
                    fontFamily: 'monospace',
                    fontSize: '0.85rem',
                    overflow: 'auto',
                    maxHeight: '200px'
                  }}
                >
                  <pre style={{ margin: 0 }}>
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </Box>
              )}
            </Box>

            <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid var(--border)', display: 'flex', gap: 4 }}>
              <Box>
                <Typography sx={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', mb: '4px' }}>
                  Account Status
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  Active <Box sx={{ width: 8, height: 8, bgcolor: 'var(--success)', borderRadius: '50%' }} />
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.7rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', mb: '4px' }}>
                  Last Active
                </Typography>
                <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  2 minutes ago
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '24px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              bgcolor: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1, bgcolor: 'var(--primary)', color: 'white', borderRadius: '6px' }}>
                <Clock size={20} />
              </Box>
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>Active Session Activity Monitoring</Typography>
                <Typography sx={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Your session is secured using standard RBAC protocols. All requests are logged for security auditing.</Typography>
              </Box>
            </Box>
            <Button variant="outlined" size="small" endIcon={<ExternalLink size={14} />} sx={{ borderColor: 'var(--border)', color: 'var(--text-main)', textTransform: 'none' }}>
              View Logs
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
