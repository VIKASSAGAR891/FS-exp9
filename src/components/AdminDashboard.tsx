import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Typography, 
  Paper, 
  Grid, 
  Box,
  LinearProgress,
  Button,
  Chip
} from '@mui/material';
import { ShieldCheck, Download, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState<any>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  
  const username = sessionStorage.getItem('user');
  const password = sessionStorage.getItem('password');

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const res = await axios.get('/api/admin/dashboard', {
          auth: { username: username || '', password: password || '' }
        });
        setAdminData(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Access Denied');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [username, password]);

  if (error) {
    return (
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Paper elevation={0} sx={{ p: 4, display: 'inline-block', border: '1px solid var(--danger)', bgcolor: '#fee2e2', borderRadius: '8px' }}>
          <Box sx={{ color: 'var(--danger)', mb: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
            <AlertTriangle size={24} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Security Violation</Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#991b1b' }}>{error}</Typography>
          <Button 
            variant="contained" 
            sx={{ mt: 2, bgcolor: 'var(--danger)', '&:hover': { bgcolor: '#b91c1c' } }} 
            onClick={() => window.location.href = '/user'}
          >
            Back to Safety
          </Button>
        </Paper>
      </Box>
    );
  }

  const mockEvents = [
    { id: 'j_doe_99', time: '2023-10-24 14:02:11', endpoint: '/api/user/profile', role: 'USER', status: 'SUCCESS' },
    { id: 'm_smith_04', time: '2023-10-24 14:05:45', endpoint: '/api/admin/dashboard', role: 'USER', status: 'DENIED' },
    { id: username || 'admin_user', time: '2023-10-24 14:08:22', endpoint: '/api/admin/dashboard', role: 'ADMIN', status: 'SUCCESS' },
    { id: 'k_vance_21', time: '2023-10-24 14:10:01', endpoint: '/api/user/profile', role: 'USER', status: 'SUCCESS' },
    { id: 'guest_332', time: '2023-10-24 14:12:30', endpoint: '/api/admin/config', role: 'USER', status: 'DENIED' },
  ];

  return (
    <Box>
      <Box sx={{ mb: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h5" sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <ShieldCheck size={28} color="var(--primary)" /> System Overview
        </Typography>
      </Box>

      {loading && <LinearProgress sx={{ mb: '32px', height: 2, borderRadius: 1 }} />}

      <Grid container spacing={3} sx={{ mb: '32px' }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '20px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              bgcolor: 'white'
            }}
          >
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', mb: '8px' }}>
              Total Users
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {adminData?.stats?.users || '1,284'}
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '20px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              bgcolor: 'white'
            }}
          >
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', mb: '8px' }}>
              System Uptime
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {adminData?.stats?.uptime || '99.9%'}
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: '20px', 
              borderRadius: '8px', 
              border: '1px solid var(--border)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              bgcolor: 'white'
            }}
          >
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', mb: '8px' }}>
              Pending Tasks
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'var(--danger)' }}>
              {adminData?.stats?.transactions || '12'}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Paper 
        elevation={0}
        sx={{ 
          borderRadius: '8px', 
          border: '1px solid var(--border)', 
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          bgcolor: 'white'
        }}
      >
        <Box sx={{ px: '24px', py: '16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontWeight: 600 }}>Recent Authentication Events</Typography>
          <Button 
            variant="outlined" 
            size="small" 
            startIcon={<Download size={14} />}
            sx={{ 
              fontSize: '0.75rem', 
              textTransform: 'none', 
              borderColor: 'var(--border)', 
              color: 'var(--text-main)', 
              '&:hover': { borderColor: 'var(--text-light)', bgcolor: 'rgba(0,0,0,0.02)' } 
            }}
          >
            Export CSV
          </Button>
        </Box>
        <Box sx={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ height: '40px' }}>
                <th style={{ padding: '12px 24px', background: '#f8fafc', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>User ID</th>
                <th style={{ padding: '12px 24px', background: '#f8fafc', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>Timestamp</th>
                <th style={{ padding: '12px 24px', background: '#f8fafc', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>Endpoint</th>
                <th style={{ padding: '12px 24px', background: '#f8fafc', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>Role</th>
                <th style={{ padding: '12px 24px', background: '#f8fafc', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.75rem' }}>Result</th>
              </tr>
            </thead>
            <tbody>
              {mockEvents.map((event, i) => (
                <tr key={i} style={{ height: '48px' }}>
                  <td style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)' }}>{event.id}</td>
                  <td style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)' }}>{event.time}</td>
                  <td style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', fontFamily: 'monospace', color: 'var(--text-light)' }}>{event.endpoint}</td>
                  <td style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)' }}>
                    <Chip label={event.role} size="small" sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }} />
                  </td>
                  <td style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)' }}>
                    <span 
                      style={{ 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        fontSize: '0.75rem', 
                        fontWeight: 500,
                        backgroundColor: event.status === 'SUCCESS' ? '#dcfce7' : '#fee2e2',
                        color: event.status === 'SUCCESS' ? '#166534' : '#991b1b'
                      }}
                    >
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Paper>
    </Box>
  );
}
