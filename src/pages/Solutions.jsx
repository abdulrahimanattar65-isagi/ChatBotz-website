import SEO from '../components/SEO'
import CTA from '../components/CTA'
import { Section, SectionHeading, PageHeader } from '../components/Section'
import FeatureGrid from '../components/FeatureGrid'
import { solutions } from '../data/content'

export default function Solutions() {
  return (
    <>
      <SEO title="Solutions" description="Discover how retail stores, restaurants, hotels, clinics, real estate agencies and educational institutions can automate customer conversations with ChatBotz." path="/solutions" />
      <PageHeader title="Solutions" text="Discover how retail stores, restaurants, hotels, clinics, real estate agencies and educational institutions can automate customer conversations with ChatBotz." />
      <Section><FeatureGrid items={solutions} cols="lg:grid-cols-3" /></Section>
      <CTA />
    </>
  )
}
