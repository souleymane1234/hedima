import { ArrowRight, UserRound, ShieldCheck, Eye } from 'lucide-react'
import Hero from '../components/home/Hero.jsx'
import Section from '../components/common/Section.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Button from '../components/common/Button.jsx'
import Img from '../components/common/Img.jsx'
import Reveal from '../components/common/Reveal.jsx'
import ServiceCard from '../components/common/ServiceCard.jsx'
import ValueCard from '../components/common/ValueCard.jsx'
import CTASection from '../components/common/CTASection.jsx'
import Seo from '../components/common/Seo.jsx'
import { BRAND } from '../data/brand.js'
import { SERVICES, VALUES, APPROACH_STEPS } from '../data/services.js'

const ICONS = {
  interlocuteur: <UserRound size={26} strokeWidth={1.6} />,
  reactivite: <ShieldCheck size={26} strokeWidth={1.6} />,
  transparence: <Eye size={26} strokeWidth={1.6} />,
}

const PILLARS = ['Gestion locative', 'Conciergerie privée', 'Approvisionnement chantier']

export default function Home() {
  return (
    <>
      <Seo
        title={`${BRAND.shortName} — ${BRAND.slogan}`}
        description="HEDIMA IMMOBILIER SERVICE est votre partenaire de confiance pour gérer, entretenir et valoriser vos biens immobiliers en Côte d’Ivoire. Gestion locative, conciergerie privée et approvisionnement chantier."
      />
      <Hero />

      <Section tone="white" aria-labelledby="intro-title">
        <div className="split">
          <Reveal variant="left" className="split__media">
            <Img
              src="/images/femme-africaine.webp"
              alt="Femme africaine confiante, symbole de l’accompagnement Hedima"
            />
          </Reveal>
          <Reveal variant="right" delay={140} className="split__copy">
            <SectionTitle
              id="intro-title"
              title="Qui sommes-nous ?"
              text="HEDIMA IMMOBILIER SERVICE est votre partenaire de confiance pour gérer, entretenir et valoriser vos biens immobiliers en Côte d’Ivoire."
            />
            <p>
              Nous accompagnons les propriétaires, bailleurs et particuliers à chaque étape :
              de la construction ou rénovation de votre bien jusqu’à sa mise en location,
              tout en assurant une conciergerie privée sur mesure pour régler tous les imprévus
              et besoins techniques du quotidien.
            </p>
            <ul className="pill-list">
              {PILLARS.map((label, i) => (
                <Reveal as="li" key={label} delay={220 + i * 90} variant="scale">
                  {label}
                </Reveal>
              ))}
            </ul>
            <Reveal delay={480} variant="up">
              <Button to="/a-propos" variant="outline" icon={<ArrowRight size={16} aria-hidden="true" />}>
                Connaître Hedima
              </Button>
            </Reveal>
          </Reveal>
        </div>
      </Section>

      <Section tone="cream" aria-labelledby="services-title">
        <Reveal variant="up">
          <SectionTitle
            id="services-title"
            title="Nos trois expertises"
            text="Gestion locative, conciergerie privée et approvisionnement chantier : un partenaire unique pour simplifier votre quotidien."
          />
        </Reveal>
        <div className="card-grid card-grid--services">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              delay={80 + i * 100}
            />
          ))}
        </div>
      </Section>

      <Section tone="mist" aria-labelledby="why-title" className="values-section">
        <Reveal variant="up">
          <SectionTitle
            id="why-title"
            align="center"
            title="Notre promesse"
            text="Un accompagnement pensé pour vous libérer des contraintes du quotidien, avec clarté et fiabilité."
          />
        </Reveal>
        <div className="card-grid card-grid--3 card-grid--values">
          {VALUES.map((value, i) => (
            <ValueCard
              key={value.id}
              icon={ICONS[value.id]}
              title={value.title}
              text={value.text}
              index={i}
              delay={120 + i * 140}
            />
          ))}
        </div>
      </Section>

      <Section tone="sand" aria-labelledby="approche-title" className="approach-section">
        <Reveal variant="up">
          <SectionTitle
            id="approche-title"
            title="Simplifiez votre quotidien"
            text="Que vous ayez un bien à louer, un chantier à équiper ou besoin d’un dépannage rapide à domicile, notre équipe est à votre écoute."
          />
        </Reveal>
        <ol className="timeline">
          {APPROACH_STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.n}
              delay={100 + i * 150}
              variant="up"
              className="timeline__step"
            >
              <span className="timeline__n">{step.n}</span>
              <div className="timeline__content">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CTASection
        title="Simplifiez votre quotidien dès aujourd’hui"
        text="Que vous ayez un bien à louer, un chantier à équiper ou besoin d’un dépannage rapide à domicile, notre équipe est à votre écoute."
        label="Contactez-nous"
      />
    </>
  )
}
