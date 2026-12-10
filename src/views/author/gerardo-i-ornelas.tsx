import { withPage } from "../../lib/site"
import * as React from "react"
import { Link, type HeadFC } from "../../lib/site"
import {
  Box,
  Container,
  Divider,
  Grid,
  Link as MuiLink,
  Stack,
  Typography,
} from "@mui/material"
import { LayoutAlt } from "../../components/Layout"
import { Seo, seoDefaults } from "../../components/Seo"
import ImgAuthor from "../../images/hero-author.png?url"
import {
  contactEmail,
  education,
  experience,
  experienceLine,
  services,
} from "../../content/profile"

const AuthorPage: React.FC = () => {
  return (
    <LayoutAlt>
      <Box py={6}>
        <Container maxWidth="md">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h4" component="h1">
                Gerardo I. Ornelas
              </Typography>
              <Typography variant="h6" color="primary" sx={{ mb: 2 }}>
                Systems architect, founder, and advisor for governed AI and
                trusted visibility.
              </Typography>
              <Typography paragraph>
                Gerardo I. Ornelas works at two points where AI-era businesses
                win or fail: the authority to act and the ability to be
                understood. He helps mortgage organizations govern
                consequential AI with clear controls and evidence, and helps
                businesses build credible visibility across search and answer
                engines.
              </Typography>
              <Typography paragraph>
                His mortgage AI governance practice operates through Crittora.
                His AI visibility practice includes work on XEO Director by XEO
                Labs. He is also the author of the Agent Permission Protocol, a
                framework for explicit authority and reviewable evidence.
              </Typography>
              <Typography paragraph>
                His writing and speaking explain the connecting doctrine:
                high-trust AI needs governed action in operations and reliable
                public information people can understand and trust.
              </Typography>
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  Start Here
                </Typography>
                <Stack spacing={1}>
                  <Typography>
                    <Link to="/authority-layer/">
                      Authority Layer Research
                    </Link>
                  </Typography>
                  <Typography>
                    <Link to="/research/verifiably-human/">Verifiably Human research status</Link>
                  </Typography>
                  <Typography>
                    <Link to="/blog/securing-autonomy/">Securing Autonomy</Link>
                  </Typography>
                  <Typography>
                    <Link to="/#contact">Request a briefing</Link>
                  </Typography>
                  <Typography>
                    <MuiLink href={`mailto:${contactEmail}`}>
                      Email Gerardo at {contactEmail}
                    </MuiLink>
                  </Typography>
                </Stack>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box
                component="img"
                src={ImgAuthor}
                alt="Gerardo I. Ornelas"
                sx={{ width: "100%", borderRadius: 2 }}
              />
            </Grid>
          </Grid>

          <Divider sx={{ my: 6 }} />

          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              Experience
            </Typography>
            <Typography paragraph>{experienceLine}</Typography>
            <Stack spacing={3}>
              {experience.map(entry => (
                <Box key={`${entry.employer}-${entry.role}`}>
                  <Typography variant="h6" component="h3">
                    {entry.role}, {entry.employer}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {entry.dates}
                  </Typography>
                  {entry.summary ? (
                    <Typography sx={{ mt: 0.5 }}>{entry.summary}</Typography>
                  ) : null}
                </Box>
              ))}
            </Stack>
          </Box>

          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              Services
            </Typography>
            <Stack spacing={2}>
              {services.map(service => (
                <Box key={service.name}>
                  <Typography variant="h6" component="h3">
                    {service.name}
                  </Typography>
                  <Typography>{service.description}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              Education
            </Typography>
            <Typography>
              {education.degree} {education.field} ({education.concentration}),{" "}
              {education.institution}
            </Typography>
          </Box>

          <Box component="section" sx={{ mb: 6 }}>
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              Recognition
            </Typography>
            <Typography>Marquis Who's Who honored listee, May 2024.</Typography>
          </Box>

          <Box component="section">
            <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
              Contact
            </Typography>
            <Typography>
              Gerardo is based in San Antonio, TX. Email{" "}
              <MuiLink href={`mailto:${contactEmail}`}>{contactEmail}</MuiLink>{" "}
              or <Link to="/#contact">request a briefing</Link>.
            </Typography>
          </Box>
        </Container>
      </Box>
    </LayoutAlt>
  )
}

export const Head: HeadFC = () => {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gerardo I. Ornelas",
    url: `${seoDefaults.siteUrl}/author/gerardo-i-ornelas/`,
    jobTitle: "Systems Architect, Founder, and Advisor",
    description:
      "Gerardo I. Ornelas works on mortgage AI governance, execution evidence, and AI-era visibility systems.",
    email: `mailto:${contactEmail}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    knowsAbout: [
      "Mortgage AI governance",
      "AI controls and evidence",
      "AI visibility",
      "Cross-engine strategy",
      "Agent Permission Protocol",
    ],
    sameAs: [
      "https://www.github.com/gerardoiornelas",
      "https://x.com/gerardoiornelas",
      "https://www.linkedin.com/in/gerardo-i-ornelas/",
    ],
  }

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${seoDefaults.siteUrl}/author/gerardo-i-ornelas/`,
    mainEntity: {
      "@type": "Person",
      name: "Gerardo I. Ornelas",
    },
  }

  return (
    <Seo
      title="Gerardo I. Ornelas"
      description="Gerardo I. Ornelas works on mortgage AI governance, execution evidence, and AI-era visibility systems."
      pathname="/author/gerardo-i-ornelas/"
      image={ImgAuthor}
      jsonLd={[personSchema, profileSchema]}
    />
  )
}

export default withPage(AuthorPage)
