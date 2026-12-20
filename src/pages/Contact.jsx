import { Phone, MapPin, MessageCircle, Mail } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import Section from '../components/common/Section.jsx'
import Button from '../components/common/Button.jsx'
import Reveal from '../components/common/Reveal.jsx'
import ContactForm from '../components/common/ContactForm.jsx'
import Seo from '../components/common/Seo.jsx'
import { BRAND } from '../data/brand.js'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact HEDIMA | Cocody, Abidjan"
        description="Contactez HEDIMA IMMOBILIER SERVICE à Cocody, Abidjan. Téléphone et WhatsApp +225 0768118009. E-mail : servicecommercial@hedima.net."
      />
      <PageHero
        eyebrow="Contact"
        title="Simplifiez votre quotidien dès aujourd’hui"
        text="Que vous ayez un bien à louer, un chantier à équiper ou besoin d’un dépannage rapide à domicile, notre équipe est à votre écoute."
        image="/images/tropical.webp"
        alt="Villa blanche tropicale avec palmiers et piscine, Afrique de l’Ouest"
      />

      <Section tone="white" aria-labelledby="contact-title">
        <div className="contact-layout">
          <Reveal>
            <h2 id="contact-title">Contactez-nous</h2>
            <ul className="contact-facts">
              <li>
                <MapPin size={20} aria-hidden="true" />
                <div>
                  <span>Adresse</span>
                  <strong>{BRAND.location}</strong>
                </div>
              </li>
              <li>
                <Phone size={20} aria-hidden="true" />
                <div>
                  <span>Téléphone / WhatsApp</span>
                  <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                </div>
              </li>
              <li>
                <Mail size={20} aria-hidden="true" />
                <div>
                  <span>E-mail</span>
                  <a href={BRAND.emailHref}>{BRAND.email}</a>
                </div>
              </li>
            </ul>
            <div className="contact-actions">
              <Button href={BRAND.phoneHref}>Appeler</Button>
              <Button
                href={BRAND.whatsappHref}
                variant="gold"
                icon={<MessageCircle size={16} aria-hidden="true" />}
              >
                WhatsApp
              </Button>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
