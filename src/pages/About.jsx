import PageHero from '../components/common/PageHero.jsx'
import Section from '../components/common/Section.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Img from '../components/common/Img.jsx'
import Reveal from '../components/common/Reveal.jsx'
import CTASection from '../components/common/CTASection.jsx'
import Seo from '../components/common/Seo.jsx'
import { BRAND } from '../data/brand.js'

const INFO_BLOCKS = [
  {
    id: 'interlocuteur',
    title: 'Un interlocuteur unique',
    text: 'Plus besoin de multiplier les contacts pour vos loyers, vos travaux ou vos dépannages.',
  },
  {
    id: 'reactivite',
    title: 'Réactivité et fiabilité',
    text: 'Des techniciens qualifiés et des équipes sélectionnées avec rigueur.',
  },
  {
    id: 'transparence',
    title: 'Transparence',
    text: 'Des devis clairs et un suivi précis de chaque intervention.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title={`À propos de ${BRAND.shortName} | Partenaire immobilier en Côte d’Ivoire`}
        description="HEDIMA IMMOBILIER SERVICE gère, entretient et valorise vos biens immobiliers en Côte d’Ivoire. Présentation, engagement et promesse."
      />
      <PageHero
        eyebrow="Présentation & engagement"
        title="Qui sommes-nous ?"
        text="HEDIMA IMMOBILIER SERVICE est votre partenaire de confiance pour gérer, entretenir et valoriser vos biens immobiliers en Côte d’Ivoire."
        image="/images/architecture.webp"
        alt="Villa résidentielle africaine, dans l’esprit des maisons de standing en Côte d’Ivoire"
      />

      <Section tone="white" aria-labelledby="entreprise-title">
        <div className="split">
          <Reveal variant="left" className="split__copy">
            <SectionTitle
              id="entreprise-title"
              title="Votre partenaire immobilier global"
              text="Nous accompagnons les propriétaires, bailleurs et particuliers à chaque étape : de la construction ou rénovation de votre bien jusqu’à sa mise en location, tout en assurant une conciergerie privée sur mesure pour régler tous les imprévus et besoins techniques du quotidien."
            />
            <Reveal delay={180} variant="up">
              <p>
                {BRAND.slogan} {BRAND.tagline}.
              </p>
            </Reveal>
          </Reveal>
          <Reveal variant="right" delay={140} className="split__media">
            <Img src="/images/cour.webp" alt="Patio et piscine d’une résidence tropicale africaine" />
          </Reveal>
        </div>
      </Section>

      <Section tone="cream" aria-labelledby="promesse-title" className="about-info-section">
        <Reveal variant="up">
          <SectionTitle
            id="promesse-title"
            title="Notre promesse"
            text="Trois engagements pour gérer, entretenir et valoriser votre bien avec sérénité."
          />
        </Reveal>
        <div className="info-grid">
          {INFO_BLOCKS.map((block, i) => (
            <Reveal
              as="article"
              key={block.id}
              className="info-block"
              delay={80 + i * 130}
              variant="scale"
            >
              <span className="info-block__index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2>{block.title}</h2>
              <p>{block.text}</p>
              <span className="info-block__line" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Simplifiez votre quotidien dès aujourd’hui"
        text="Que vous ayez un bien à louer, un chantier à équiper ou besoin d’un dépannage rapide à domicile, notre équipe est à votre écoute."
        label="Contactez-nous"
      />
    </>
  )
}
