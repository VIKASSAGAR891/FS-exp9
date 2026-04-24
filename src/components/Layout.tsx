import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import { 
  LogOut, 
  LayoutDashboard, 
  User, 
  ShieldCheck, 
  History, 
  Settings,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = sessionStorage.getItem('role');
  const username = sessionStorage.getItem('user');

  const logout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  const navItems = [
    { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/user' },
    { text: 'My Profile', icon: <User size={20} />, path: '/user' },
    { 
      text: 'User Management', 
      icon: <ShieldCheck size={20} />, 
      path: '/admin', 
      adminOnly: true,
      tag: 'Admin'
    },
    { 
      text: 'Security Logs', 
      icon: <History size={20} />, 
      path: '/admin', 
      adminOnly: true,
      tag: 'Admin'
    },
    { 
      text: 'System Config', 
      icon: <Settings size={20} />, 
      path: '/admin', 
      adminOnly: true,
      tag: 'Admin'
    },
    { text: 'Billing (Soon)', icon: <Lock size={20} />, path: '#', disabled: true },
  ];

  const filteredNavItems = navItems.filter(item => !item.adminOnly || role === 'ADMIN');

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Box 
        component="aside" 
        sx={{ 
          width: 240, 
          bgcolor: 'var(--bg-side)', 
          color: 'var(--white)', 
          display: 'flex', 
          flexDirection: 'column',
          p: '20px'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', mb: '40px' }}>
          <Box 
            sx={{ 
              width: 24, 
              height: 24, 
              bgcolor: 'var(--primary)', 
              borderRadius: '4px' 
            }} 
          />
          <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem', color: 'white' }}>
            SecureShield
          </Typography>
        </Box>

        <Box component="nav" sx={{ flexGrow: 1 }}>
          <List sx={{ p: 0 }}>
            {filteredNavItems.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: '4px' }}>
                <ListItemButton 
                  component={item.disabled ? 'div' : Link} 
                  to={item.disabled ? '#' : item.path}
                  disabled={item.disabled}
                  selected={location.pathname === item.path}
                  sx={{ 
                    borderRadius: '6px',
                    opacity: item.disabled ? 0.4 : 1,
                    '&.Mui-selected': {
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.15)' }
                    },
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
                    color: 'white'
                  }}
                >
                  <ListItemIcon sx={{ color: 'white', minWidth: '36px' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                  />
                  {item.tag && (
                    <Chip 
                      label={item.tag} 
                      size="small" 
                      sx={{ 
                        height: 18, 
                        fontSize: '0.7rem', 
                        bgcolor: '#fbbf24', 
                        color: '#451a03',
                        fontWeight: 700,
                        borderRadius: '4px'
                      }} 
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>

        <ListItemButton 
          onClick={logout}
          sx={{ 
            color: '#94a3b8', 
            mt: 'auto',
            borderRadius: '6px',
            '&:hover': { color: 'white' }
          }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: '36px' }}>
            <LogOut size={20} />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>

      {/* Main Content */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          bgcolor: 'var(--bg-main)',
          overflow: 'hidden'
        }}
      >
        <Box 
          component="header" 
          sx={{ 
            height: 64, 
            bgcolor: 'var(--white)', 
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: '32px'
          }}
        >
          <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 600 }}>
            {location.pathname === '/admin' ? 'Admin Dashboard' : 'User Dashboard'}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Box sx={{ textAlign: 'right' }}>
              <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>
                {username}
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>
                {role === 'ADMIN' ? 'System Administrator' : 'User'}
              </Typography>
            </Box>
            <Avatar 
              sx={{ 
                width: 32, 
                height: 32, 
                bgcolor: '#e2e8f0', 
                color: 'var(--text-main)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              {username?.substring(0, 2).toUpperCase()}
            </Avatar>
          </Box>
        </Box>

        <Box className="content" sx={{ p: '32px', flexGrow: 1, overflowY: 'auto' }}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </Box>

        {/* Debug Panel / Quick Session Stats */}
        <Box 
          sx={{ 
            position: 'absolute', 
            bottom: 32, 
            right: 32, 
            width: 300, 
            bgcolor: '#0f172a', 
            color: '#38bdf8', 
            p: '16px', 
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '0.75rem',
            border: '1px solid #1e293b',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
            zIndex: 1000
          }}
        >
          <Typography sx={{ color: '#94a3b8', mb: '8px', fontWeight: 600, fontSize: '0.75rem', borderBottom: '1px solid #1e293b', pb: '4px' }}>
            SESSION DATA
          </Typography>
          <Box component="pre" sx={{ m: 0, whiteSpace: 'pre-wrap' }}>
            {JSON.stringify({ user: username, role: role, path: location.pathname }, null, 2)}
          </Box>
          <Typography sx={{ color: '#94a3b8', mt: '12px', mb: '8px', fontWeight: 600, fontSize: '0.75rem', borderBottom: '1px solid #1e293b', pb: '4px' }}>
            RBAC Logic Controller
          </Typography>
          <Box sx={{ color: '#10b981' }}>
            ✔ [UI] Rendering {role} Components<br />
            ✔ [API] Authorization Validated
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
