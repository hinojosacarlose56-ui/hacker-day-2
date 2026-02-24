import React, { useContext } from 'react'
// MUI specific imports -- keep note of these in the future 
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'

// router link for navigation
import { Link } from 'react-router-dom'
// context
import { TitleContext } from '../context/TitleContext'

const Header = () => {
  const { name } = useContext(TitleContext)
  const greeting = name
    ? `Welcome ${name} to Codecraft Intranet`
    : 'Hey there! Welcome to this app!'

  return (
    <AppBar position="static" sx={{ backgroundColor: '#aa1616' }}>
      <Toolbar>
        <Typography variant="h3" component="div" sx={{ flexGrow: 1 }}>
          {greeting}
        </Typography>

        {/* nav features*/}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/employee-management">
            Employees
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Header