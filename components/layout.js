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
      <header>
        <Container>
          <Stack container direction="row" justifyContent="space-between" alignItems="center">
            <Link href="/">
              <h1 className={styles.title}><img src="/images/svg/seven23_logo.svg" alt="Seven23 logo" /> <img src="/images/svg/seven23.svg" alt="Seven23" style={{ height: 28, marginTop: 2 }} /></h1>
            </Link>
            <Stack direction="row" alignItems="center" spacing={2} display={{ xs: 'none', md: 'flex' }}>
              <Link href="/product"><Button>Product</Button></Link>
              <Link href="/pricing"><Button>Pricing</Button></Link>
              <Link href="/about-us"><Button>About us</Button></Link>
              <Link href="/resources"><Button>Resources</Button></Link>
            </Stack>

            <Box  display={{ xs: 'flex', md: 'none' }}>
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
                    <ListItemButton component="a" href="/product">
                      <ListItemText primary="Product"/>
                    </ListItemButton>
                  </ListItem>
                  <ListItem>
                    <ListItemButton component="a" href="/pricing">
                      <ListItemText primary="Pricing"/>
                    </ListItemButton>
                  </ListItem>
                  <ListItem>
                    <ListItemButton component="a" href="/resources">
                      <ListItemText primary="Resources"/>
                    </ListItemButton>
                  </ListItem>
                  <ListItem>
                    <ListItemButton component="a" href="/about-us">
                      <ListItemText primary="About us"/>
                    </ListItemButton>
                  </ListItem>
                </List>
              </nav>
            </Drawer>
          </Stack>
        </Container>
      </header>
      <main className="main">
        {children}
      </main>
      <footer id="footer" className={styles.footer}>
        <Container>
          <Grid container>
            <Grid item xs={6} sm={3}>
              <nav>
                <List>
                  <ListItem disablePadding>
                    <Link href="/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Home"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="/product">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Product"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="/pricing">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Pricing"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="/resources">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Resources"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="/about-us">
                      <ListItemButton dense={true}>
                        <ListItemText primary="About us"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                </List>
              </nav>
            </Grid>
            <Grid item xs={6} sm={3}>
              <nav>
                <List>
                  <ListItem disablePadding>
                    <Link href="https://github.com/sebastienbarbier/seven23">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Github"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="https://seven23.readthedocs.io/en/latest/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Documentation"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="https://blog.seven23.io/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Blog"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="https://status.seven23.io/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Status"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="https://twitter.com/seven23_app">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Twitter"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                </List>
              </nav>
            </Grid>
            <Grid item xs={6} sm={3}>
              <nav>
                <List>
                  <ListItem disablePadding>
                    <Link href="/terms/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Terms of Service"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                  <ListItem disablePadding>
                    <Link href="/legals/">
                      <ListItemButton dense={true}>
                        <ListItemText primary="Legals & Copyright"/>
                      </ListItemButton>
                    </Link>
                  </ListItem>
                </List>
              </nav>
            </Grid>
            <Grid item container xs={6} sm={3} alignItems="flex-end">
              <p style={{ fontSize: '0.9em', textAlign: 'right', fontStyle: 'italic', fontWeight: 300 }}>Developed by<br />
                <a href="https://sebastienbarbier.com">
                  <img src="/images/svg/sebastienbarbier_logo.svg" alt="sebastienbarbier logo" style={{ height: '1.4em' }} />
                </a>
              </p>
            </Grid>
            <Grid item xs={12}>
              <Typography style={{ textAlign: 'center', fontSize: '0.9em', paddingTop: 4, paddingBottom: 4 }}>{year} - Seven23</Typography>
            </Grid>
          </Grid>
        </Container>
      </footer>
    </div>
  )
}