import React, { useState } from 'react';

import Head from 'next/head'
import styles from './layout.module.scss'

import Typography from '@mui/material/Typography';

import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

import Drawer from '@mui/material/Drawer';

import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import Link from 'next/link'

export default function Layout({ children, home }) {

  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const year = new Date().getFullYear();

  return (
    <div>
      <Head>
        <title>Seven23 - Budget app</title>
        <meta name="description" content="Fully manual budget app to track your expenses. Completely opensource, with privacy by design." />
      </Head>
      <Container maxWidth="xl" disableGutters sx={{ px: { xl: 8, lg: 8, md: 4, sm: 2, xs: 2 }}}>
        <header>
          <Box>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 1 }}>
              <Link href="/">
                <h1 className={styles.title}><img src="/images/svg/seven23_logo.svg" alt="Seven23 logo" /> <img src="/images/svg/seven23.svg" alt="Seven23" style={{ height: 28, marginTop: 2 }} /></h1>
              </Link>
              <Stack direction="row" alignItems="center" spacing={2} display={{ xs: 'none', md: 'flex' }}>
                <Link href="/features"><Button>Features</Button></Link>
                <Link href="/pricing"><Button>Pricing</Button></Link>
                <Link href="/about-us"><Button>About us</Button></Link>
                <Link href="https://app.seven23.io" target="_blank">
                  <Button variant="contained" disableElevation>
                    Open app <OpenInNewIcon sx={{ fontSize: 16, marginLeft: 1 }}/>
                  </Button>
                </Link>
              </Stack>

              <Box display={{ xs: 'flex', md: 'none' }}>
                <IconButton onClick={() => setDrawerOpen(true) }>
                  <MenuIcon color="primary" />
                </IconButton>
              </Box>

              <Drawer
                anchor="right"
                open={isDrawerOpen}
                onClose={() => setDrawerOpen(false)}>
                  <Box style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 20, paddingRight: 26  }}>
                    <IconButton onClick={() => setDrawerOpen(false) }>
                      <CloseIcon />
                    </IconButton>
                  </Box>
                  <nav>
                    <List style={{ width: 300, maxWidth: '80vw'}}>
                      <ListItem>
                        <ListItemButton component="a" href="/">
                          <ListItemText primary="Home"/>
                        </ListItemButton>
                      </ListItem>
                      <ListItem>
                        <ListItemButton component="a" href="/features">
                          <ListItemText primary="Features"/>
                        </ListItemButton>
                      </ListItem>
                      <ListItem>
                        <ListItemButton component="a" href="/pricing">
                          <ListItemText primary="Pricing"/>
                        </ListItemButton>
                      </ListItem>
                      <ListItem>
                        <ListItemButton component="a" href="/about-us">
                          <ListItemText primary="About us"/>
                        </ListItemButton>
                      </ListItem>
                      <ListItem sx={{ paddingTop: 4, width: '100%'}}>
                        <Link href="https://app.seven23.io">
                          <Button variant="contained" disableElevation>Open app</Button>
                        </Link>
                      </ListItem>
                    </List>
                  </nav>
              </Drawer>
            </Stack>
          </Box>
        </header>
        <main className="main">
          {children}
        </main>
        <footer id="footer" className={styles.footer}>
          <Box>
            <Grid container sx={{ pb: 3 }}>
              <Grid item xs={6} sm={3}>
                <nav>
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/">
                        <ListItemText primary="Home"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/features">
                        <ListItemText primary="Features"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/pricing">
                        <ListItemText primary="Pricing"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/resources">
                        <ListItemText primary="Resources"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/about-us">
                        <ListItemText primary="About us"/>
                      </ListItemButton>
                    </ListItem>
                  </List>
                </nav>
              </Grid>
              <Grid item xs={6} sm={3}>
                <nav>
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="https://github.com/sebastienbarbier/seven23">
                        <ListItemText primary="Github"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="https://seven23.readthedocs.io/en/latest/">
                        <ListItemText primary="Documentation"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="https://blog.seven23.io/">
                        <ListItemText primary="Blog"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="https://status.seven23.io/">
                        <ListItemText primary="Status"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="https://x.com/seven23_app">
                        <ListItemText primary="X"/>
                      </ListItemButton>
                    </ListItem>
                  </List>
                </nav>
              </Grid>
              <Grid item xs={6} sm={3}>
                <nav>
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/terms/">
                        <ListItemText primary="Terms of Service"/>
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton dense={true} component={Link} href="/legals/">
                        <ListItemText primary="Legals & Copyright"/>
                      </ListItemButton>
                    </ListItem>
                  </List>
                </nav>
              </Grid>
              <Grid container item xs={6} sm={3} alignItems="flex-end" justifyContent="flex-end">
                <p style={{ fontSize: '0.9em', textAlign: 'right', fontStyle: 'italic', fontWeight: 300 }}>Developed by<br />
                  <Link href="https://sebastienbarbier.com">
                    <img src="/images/svg/sebastienbarbier_logo.svg" alt="sebastienbarbier logo" style={{ height: '1.4em' }} />
                  </Link>
                </p>
              </Grid>
            </Grid>
          </Box>
        </footer>
      </Container>
    </div>
  )
}