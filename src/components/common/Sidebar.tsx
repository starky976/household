import React, { CSSProperties } from 'react'
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import EqualizerIcon from '@mui/icons-material/Equalizer';
import Toolbar from '@mui/material/Toolbar';
import { MenuItem } from '@mui/material';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
    drawerWidth: number;
    mobileOpen: boolean;
    handleDrawerClose: () => void;
    handleDrawerTransitionEnd: () => void;
}
interface MenuItem {
    text: string;
    icon: React.ComponentType;
    path: string;
}

const Sidebar = ({ drawerWidth, mobileOpen, handleDrawerClose, handleDrawerTransitionEnd }: SidebarProps) => {
    const menuItems: MenuItem[] = [
        { text: 'Home', icon: InboxIcon, path: '/' },
        { text: 'Report', icon: EqualizerIcon, path: '/report' },
    ];
    const inactiveStyle: CSSProperties = {
        color: 'inherit', textDecoration: 'none', display: 'block', width: '100%',
    };
    const activeStyle: CSSProperties = {
        backgroundColor: 'rgba(0, 0, 0, 0.08)', color: 'inherit', textDecoration: 'none', display: 'block', width: '100%',
    };
    const drawer = (
        <div>
            <Toolbar />
            <Divider />
            <List>
                {menuItems.map((item, index) => (
                    <NavLink key={index} to={item.path} onClick={handleDrawerClose} style={({ isActive }) => (isActive ? activeStyle : inactiveStyle)} >
                        <ListItem key={index} disablePadding>
                            <ListItemButton>
                                <ListItemIcon>
                                    <item.icon />
                                </ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    </NavLink>
                ))}
            </List>
        </div>
    );
    return (
        <Box
            component="nav"
            sx={{ width: { md: drawerWidth }, flexShrink: { sm: 0 } }}
            aria-label="mailbox folders"
        >
            {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onTransitionEnd={handleDrawerTransitionEnd}
                onClose={handleDrawerClose}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
                slotProps={{
                    root: {
                        keepMounted: true, // Better open performance on mobile.
                    },
                }}
            >
                {drawer}
            </Drawer>
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', md: 'block' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
                open
            >
                {drawer}
            </Drawer>
        </Box>
    )
}

export default Sidebar