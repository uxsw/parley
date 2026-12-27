// Baseline output for tests/prompts/page-sections.json (written by Claude from parley.md).
import { Container, Footer, Header, Stack } from 'parley';

export function AboutPage() {
  return (
    <>
      <Header
        logo="Acme"
        homeLabel="Acme, home"
        skipTo="#main"
        links={[{ label: 'Projects', href: '/projects' }]}
      />
      <main id="main" data-type-scale="content">
        <Container as="section">
          <Stack gap={3}>
            <h1>What we do</h1>
            <p>We help teams plan their projects and see how they’re going.</p>
          </Stack>
        </Container>
        <Container as="section" data-surface="inverse">
          <Stack gap={3}>
            <h2>Work with us</h2>
            <p>Tell us what you’re working on, and we’ll reply within two days.</p>
          </Stack>
        </Container>
      </main>
      <Footer links={[{ label: 'Projects', href: '/projects' }]}>Made by Acme Ltd</Footer>
    </>
  );
}
