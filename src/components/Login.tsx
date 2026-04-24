import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  Paper, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment
} from '@mui/material';
import { Lock, User, Eye, EyeOff, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.get('/api/user/profile', {
        auth: { username, password }
      });

      if (res.status === 200) {
        sessionStorage.setItem('user', username);
        sessionStorage.setItem('password', password);
        sessionStorage.setItem('role', username.toLowerCase().includes('admin') ? 'ADMIN' : 'USER');

        if (username.toLowerCase().includes('admin')) {
          navigate('/admin');
        } else {
          navigate('/user');
        }
      }
    } catch (err: any) {
      setError(err.response?.status === 401 ? 'Invalid credentials' : 'An error occurred');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box 
      className="container-fluid"
      sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'var(--bg-main)',
        color: 'var(--text-main)'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Paper 
          elevation={0} 
          sx={{ 
            p: '40px', 
            width: '400px', 
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
            bgcolor: 'white'
          }}
        >
          <Box sx={{ mb: '32px' }}>
            <Box 
              sx={{ 
                width: 48, 
                height: 48, 
                bgcolor: 'var(--primary)', 
                borderRadius: '8px', 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 2,
                color: 'white'
              }}
            >
              <Shield size={24} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              SecureShield Access
            </Typography>
            <Typography sx={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
              Enter your credentials to access the secure portal
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Username"
              variant="outlined"
              margin="normal"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '6px',
                  '& fieldset': { borderColor: 'var(--border)' },
                  '&:hover fieldset': { borderColor: 'var(--text-light)' },
                }
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <User size={18} color="var(--text-light)" />
                    </InputAdornment>
                  ),
                }
              }}
            />
            <TextField
              fullWidth
              label="Password"
              variant="outlined"
              margin="normal"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '6px',
                  '& fieldset': { borderColor: 'var(--border)' },
                  '&:hover fieldset': { borderColor: 'var(--text-light)' },
                }
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={18} color="var(--text-light)" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />

            {error && <Alert severity="error" sx={{ mt: 2, borderRadius: '6px', fontSize: '0.8rem' }}>{error}</Alert>}

            <Button
              fullWidth
              variant="contained"
              size="large"
              type="submit"
              disabled={loading}
              sx={{ 
                mt: 3, 
                mb: 2, 
                py: 1.5, 
                borderRadius: '6px', 
                bgcolor: 'var(--primary)',
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: 'none',
                '&:hover': { bgcolor: '#1565c0', boxShadow: 'none' }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Log In'}
            </Button>
          </form>

          <Box sx={{ mt: 3, p: '12px', bgcolor: '#f8fafc', borderRadius: '6px', border: '1px solid var(--border)' }}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-light)', mb: 0.5, textTransform: 'uppercase' }}>
              DEMO ACCESS
            </Typography>
            <Typography sx={{ fontSize: '0.8rem' }}>
              Admin: <b>admin_user</b> / any <br/>
              User: <b>demo_user</b> / any
            </Typography>
          </Box>
        </Paper>
      </motion.div>
    </Box>
  );
}
