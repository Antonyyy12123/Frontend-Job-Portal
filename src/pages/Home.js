import React from 'react'
import Container from '../components/Container'
export default function Home(){
  return (
    <Container>
      <div style={{ background:'#fff', padding:24, borderRadius:6 }}>
        <h1 style={{ margin:0 }}>Find your next job</h1>
        <p className="small">Search and apply to jobs from companies.</p>
      </div>
    </Container>
  )
}
