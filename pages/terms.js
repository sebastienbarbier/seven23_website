import * as React from 'react';

import Layout, { siteTitle } from '../components/layout'

import { getTermsData } from '../lib/posts'

import Head from 'next/head';
import Container from '@mui/material/Container'

export async function getStaticProps() {
  const terms = await getTermsData()
  return {
    props: {
      terms
    }
  }
}

export default function Terms({ terms }) {
  return (
    <Layout>
      <Head>
        <title>Seven23 - Terms and conditions</title>
      </Head>
      <Container>

        { terms ? <div dangerouslySetInnerHTML={{__html: terms.terms_and_conditions}}></div> : <div></div> }
      </Container>
    </Layout>
  )
}
