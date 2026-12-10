import React from "react"
import { Container, Box, Typography } from "@mui/material"

import { RowCol } from "../RowCol"
import { faqs } from "../../content/profile"

// Visible Q&A. The FAQPage JSON-LD on the homepage maps the same `faqs`,
// so every answer must stay in the server HTML (no accordion, no animation).
export const Faq: React.FC = () => {
  return (
    <Container>
      <RowCol mb={4}>
        <Typography variant="h4" component="h2" align="center">
          Questions
        </Typography>
      </RowCol>
      <RowCol>
        <Box maxWidth="md" mx="auto">
          {faqs.map((item, index) => (
            <Box
              key={item.question}
              sx={{
                py: 2.5,
                borderTop: index === 0 ? "none" : "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography component="h3" variant="h6" sx={{ mb: 1 }}>
                {item.question}
              </Typography>
              <Typography color="text.secondary">{item.answer}</Typography>
            </Box>
          ))}
        </Box>
      </RowCol>
    </Container>
  )
}
