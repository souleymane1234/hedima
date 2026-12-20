import { ArrowRight, Check } from 'lucide-react'
import PageHero from '../components/common/PageHero.jsx'
import Section from '../components/common/Section.jsx'
import Button from '../components/common/Button.jsx'
import Img from '../components/common/Img.jsx'
import Reveal from '../components/common/Reveal.jsx'
import CTASection from '../components/common/CTASection.jsx'
import Seo from '../components/common/Seo.jsx'
import { SERVICES } from '../data/services.js'

export default function Services() {
  return (
    <>
      <Seo
        title="Nos services | Gestion locative, conciergerie privée et chantier — HEDIMA"
        description="Les trois expertises de HEDIMA IMMOBILIER SERVICE : gestion locative longue et courte durée, conciergerie privée et approvisionnement chantier."
      />
      <PageHero
        eyebrow="Nos trois expertises"
        title="Une prise en charge complète de votre bien."
        text="Gestion locative, conciergerie privée et approvisionnement chantier. Chaque expertise peut être engagée séparément ou dans le cadre d’un accompagnement plus large."
        image="/images/villa.webp"
        alt="Villa contemporaine avec piscine à Bonoua, Côte d’Ivoire"
      />

      {SERVICES.map((service, index) => {
        const imageLeft = index % 2 === 0
        return (
          <Section
            key={service.id}
            id={service.id}
            tone={imageLeft ? 'white' : 'cream'}
            aria-labelledby={`${service.id}-title`}
            className="service-detail"
          >
            <div className={`split ${imageLeft ? '' : 'split--reverse'}`.trim()}>
              <Reveal
                variant={imageLeft ? 'left' : 'right'}
                className="split__media"
              >
                <Img src={service.image} alt={service.alt} />
              </Reveal>
              <Reveal
                variant={imageLeft ? 'right' : 'left'}
                delay={120}
                className="split__copy service-detail__copy"
              >
                <p className="eyebrow">0{index + 1} · {service.subtitle}</p>
                <h2 id={`${service.id}-title`}>{service.title}</h2>
                <p className="lead">{service.short}</p>
                <p>{service.text}</p>
                <ul className="check-list">
                  {service.advantages.map((item, i) => (
                    <Reveal
                      as="li"
                      key={item}
                      delay={200 + i * 90}
                      variant="up"
                      className="check-list__item"
                    >
                      <Check size={16} aria-hidden="true" />
                      {item}
                    </Reveal>
                  ))}
                </ul>
                <Reveal delay={200 + service.advantages.length * 90} variant="up">
                  <Button
                    to={`/contact?service=${service.id}`}
                    variant="gold"
                    icon={<ArrowRight size={16} aria-hidden="true" />}
                  >
                    Demander des informations
                  </Button>
                </Reveal>
              </Reveal>
            </div>
          </Section>
        )
      })}

      <CTASection
        title="Simplifiez votre quotidien dès aujourd’hui"
        text="Que vous ayez un bien à louer, un chantier à équiper ou besoin d’un dépannage rapide à domicile, notre équipe est à votre écoute."
        label="Contactez-nous"
      />
    </>
  )
}
