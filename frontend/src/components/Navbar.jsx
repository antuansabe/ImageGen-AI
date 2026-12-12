import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material'
import { AutoAwesome as SparklesIcon } from '@mui/icons-material'
import { Link as RouterLink, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <AppBar position="sticky" elevation={1} sx={{ bgcolor: 'white', color: 'text.primary' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', py: 1 }}>
          {/* Logo */}
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
            }}
          >
            <SparklesIcon
              sx={{
                fontSize: 32,
                mr: 1,
                color: '#433494',
                p: 0.5,
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: '#433494',
              }}
            >
              ImageGen.AI
            </Typography>
          </Box>

          {/* Navigation */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {isHome ? (
              <>
                <Button
                  color="inherit" sx={{display:{xs:"none",md:"inline-flex"}}}
                  onClick={() => {
                    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Tema
                </Button>
                <Button
                  color="inherit" sx={{display:{xs:"none",md:"inline-flex"}}}
                  onClick={() => {
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Encuadre
                </Button>
                <Button
                  component={RouterLink}
                  to="/app"
                  variant="contained"
                  startIcon={<SparklesIcon />}
                  sx={{
                    bgcolor: '#433494',
                    '&:hover': {
                      bgcolor: '#1565c0',
                    },
                  }}
                >
                  Generador
                </Button>
              </>
            ) : (
              <Button component={RouterLink} to="/" color="inherit">
                Inicio
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar
