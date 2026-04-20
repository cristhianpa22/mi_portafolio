import './App.css'
import { Helmet } from 'react-helmet-async'
import Header from './components/common/Header'
import Hero from './feature/Hero/Hero'
import ProjectsSection from './feature/Projects/ProjectsSection'
import StackSection from './feature/stack/StackSecion'
import AboutSection from './feature/about/AboutSection'
import ContactSection from './feature/contact/ContactSection'

function App() {

  <Helmet>
    <title>Cristhian Padilla | Full-Stack Developer & ADSO Specialist</title>
    <meta
      name="description"
      content="Portafolio de Cristhian Padilla, desarrollador Full-Stack y especialista en ADSO. Descubre mis proyectos, tecnologías y experiencia en desarrollo de software."
    />
    <meta
      name="keywords"
      content="Cristhian Padilla, Full-Stack Developer, ADSO, React, Node.js, Flutter, Desarrollo de Software, Portafolio, Madrid Cundinamarca, Programador Colombia, SENA, JAVA, JAVASCRIPT, GIT, GITHUB"
    />
    <meta name="author" content="Cristhian Padilla" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#00f2ff" />
    <meta
      property="og:title"
      content="Cristhian Padilla | Portafolio Técnico"
    />
    <meta
      property="og:description"
      content="Explora mis proyectos de desarrollo y mi trayectoria técnica en ADSO."
    />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="/assets/projects/portafolio.png" />

    <script type="application/ld+json">
      {`
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Cristhian Andrey Padilla Sabogal",
    "jobTitle": "Full-Stack Developer",
    "url": "https://mi-portafolio-sigma-topaz.vercel.app/",
    "sameAs": [
      "https://github.com/cristhianpa22",
      "https://wa.me/573143479381"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Madrid",
      "addressRegion": "Cundinamarca",
      "addressCountry": "CO"
    }
  }
`}
    </script>
  </Helmet>;

  return (
    <div className=" bg-terminal-grid font-sans text-white">
      <Header />
      <main>
        <Hero />
        <ProjectsSection />
        <StackSection />
        <AboutSection />
      </main>
      <ContactSection/>
    </div>
  );
}

export default App
