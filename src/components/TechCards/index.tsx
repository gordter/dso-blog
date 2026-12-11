import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

/**
 * Infographic-style card grid for knowledge base notes.
 *
 * Usage in MDX (the list inside a card is plain Markdown):
 *
 *   <TechGrid>
 *   <TechCard title="Network Security">
 *
 *   - Firewalls
 *   - IDS / IPS *(intrusion detection / prevention)*
 *
 *   </TechCard>
 *   </TechGrid>
 *
 * Text in *italics* is shown as a muted explanation.
 */
export function TechGrid({children}: {children: ReactNode}): ReactNode {
  return <div className={styles.grid}>{children}</div>;
}

export function TechCard({title, children}: {title: string; children: ReactNode}): ReactNode {
  return (
    <section className={styles.card}>
      <Heading as="h2" className={styles.title}>
        {title}
      </Heading>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
