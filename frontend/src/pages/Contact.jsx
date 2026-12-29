import { useEffect } from 'react'
import { Campuses, GetInTouch } from '../components/sections'
import { Section } from '../components/ui'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact | AIS Global'
  }, [])

  return (
    <Section title="Contact Us" subtitle="Register for a free demo class or talk to our counsellors.">
      <div className="mx-auto max-w-4xl space-y-8">
        <GetInTouch source="contact-page" />
        <div>
          <h2 className="mb-4 text-xl font-bold text-navy">Our Campuses</h2>
          <Campuses />
        </div>
      </div>
    </Section>
  )
}
