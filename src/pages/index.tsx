import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          <span className={styles.titleOwner}>
            <Translate id="homepage.hero.owner">DevSecOps</Translate>
          </span>
          {/* keeps title as two words for screen readers and search engines */}
          {' '}
          <span className={styles.titleMain}>
            <Translate id="homepage.hero.title">Documentation & Blog</Translate>
          </span>
        </Heading>
        <p className="hero__subtitle">
          {/* decorative shell prompt; screen readers only read the command */}
          <span className={styles.prompt} aria-hidden="true">
            <span className={styles.promptUser}>gorden</span>
            <span className={styles.promptSep}>@</span>
            <span className={styles.promptDomain}>da</span>
            <span className={styles.promptSep}>:</span>
            <span className={styles.promptPath}>~</span>
            <span className={styles.promptSep}>$</span>
          </span>{' '}
          <span className={styles.command}>
            <Translate id="homepage.hero.tagline">tail -f devsecops-course.log</Translate>
          </span>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/projects/overview">
            <Translate id="homepage.hero.button">To my Projects</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: "Gorden's DSO Learning Journal / Blog",
      })}
      description={translate({
        id: 'homepage.meta.description',
        message: 'A Learning Journal about my journey towards becoming a DevSecOps Engineer.',
      })}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
