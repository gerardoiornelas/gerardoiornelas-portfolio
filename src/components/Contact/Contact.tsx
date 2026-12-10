import React from "react"
import {
  Container,
  Box,
  TextField,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material"

import { RowCol, Row, Col } from "../RowCol"
import { Title } from "../Title"
import { contactEmail } from "../../content/profile"

export const Contact: React.FC = () => {
  const theme = useTheme()
  const isSmall = useMediaQuery(theme.breakpoints.down("sm"))
  return (
    <Container>
      <RowCol mb={4}>
        <Title variant="segment" align="center">
          Connect
        </Title>
      </RowCol>
      <RowCol mb={4}>
        <Box textAlign="center" maxWidth="md" mx="auto">
          Request a briefing for mortgage AI governance, AI visibility and
          cross-engine strategy, speaking, research, or senior advisory work in
          high-trust markets.
        </Box>
        <Box textAlign="center" maxWidth="md" mx="auto" mt={2}>
          Prefer email? <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </Box>
        <Box
          textAlign="center"
          maxWidth="md"
          mx="auto"
          mt={1}
          sx={{ opacity: 0.8 }}
        >
          San Antonio, TX
        </Box>
      </RowCol>
      <Row justifyContent="center">
        <Col xs={12} md={6}>
          <form
            data-astro-reload
            name="contact"
            method="POST"
            action="/thanks"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={() => {
              const w = window as typeof window & {
                gtag?: (...args: unknown[]) => void
              }
              w.gtag?.("event", "briefing_request_submit", {
                method: "contact_form",
                page_path: window.location.pathname,
              })
            }}
          >
            <input type="hidden" name="bot-field" />
            <input type="hidden" name="form-name" value="contact" />
            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="name"
                label="Name"
                name="name"
                required
              />
            </Box>

            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="email"
                label="Work Email"
                name="email"
                required
              />
            </Box>

            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="organization"
                label="Organization"
                name="organization"
                required
              />
            </Box>

            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="reason"
                label="Reason for reaching out"
                name="reason"
                multiline
                rows={3}
                required
              />
            </Box>

            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="timeline"
                label="Timeline"
                name="timeline"
              />
            </Box>

            <Box mb={2}>
              <TextField
                variant="filled"
                fullWidth
                id="message"
                label="Message"
                name="message"
                multiline
                rows={3}
                required
              />
            </Box>

            <Box mb={2}>
              <label>
                <input
                  type="checkbox"
                  name="newsletter"
                  value="yes"
                  style={{ marginRight: "0.5rem" }}
                />
                Subscribe to updates.
              </label>
            </Box>

            <Box display="flex" justifyContent={`flex-end`}>
              <Button
                type="submit"
                size="large"
                fullWidth={isSmall}
                variant="contained"
                color="secondary"
              >
                Send Message
              </Button>
            </Box>
          </form>
        </Col>
      </Row>
    </Container>
  )
}
