import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import ImpactStats from '@/components/sections/ImpactStats';
import CapabilityGrid from '@/components/sections/CapabilityGrid';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import PersonalProject from '@/components/sections/PersonalProject';
import LegacyHashRedirect from '@/components/ui/LegacyHashRedirect';
import Experience from '@/components/sections/Experience';
import About from '@/components/sections/About';
import TechnicalArticles from '@/components/sections/TechnicalArticles';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import BackToTop from '@/components/ui/BackToTop';

import {
  baseUrl,
  siteContent,
  impactStats,
  capabilities,
  personalProject,
  featuredProjects,
  experienceData,
  technicalArticles,
} from '@/lib/content';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Shubh Thakkar',
    jobTitle: 'Backend Software Engineer / .NET Developer',
    url: baseUrl,
    email: 'sthakkar2705@gmail.com',
    image: 'https://shubh-27.github.io/og-image.png',
    sameAs: [
      'https://github.com/Shubh-27',
      'https://linkedin.com/in/shubh-thakkar',
    ],
    knowsAbout: [
      'C#',
      '.NET 8',
      'ASP.NET Core Web API',
      'SQL Server',
      'Query Optimization',
      'Azure App Service',
      'Azure Durable Functions',
      'PostgreSQL',
      'React',
      'Next.js',
      'RAG Architecture',
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header brand={siteContent.brand} />
      <main id="main-content">
        <Hero hero={siteContent.hero} />
        <About about={siteContent.about} />
        <ImpactStats stats={impactStats} />
        <CapabilityGrid capabilities={capabilities} />
        <Experience experience={experienceData} />
        <FeaturedProjects projects={featuredProjects} />
        <PersonalProject project={personalProject} />
        <TechnicalArticles articles={technicalArticles} />
        <Contact contact={siteContent.contact} />
      </main>
      <Footer footer={siteContent.footer} />
      <LegacyHashRedirect />
      <BackToTop />
    </>
  );
}
