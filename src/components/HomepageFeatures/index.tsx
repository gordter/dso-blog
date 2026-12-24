import {useEffect, useRef, useState, type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {usePluralForm} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type Status = 'done' | 'in progress' | 'planned';
type Icon = React.ComponentType<React.ComponentProps<'svg'>>;

// Coloured logos: load as <img>, so Docusaurus doesn't inline and optimise them
const imgIcon = (src: string): Icon =>
  function ImgIcon({className}) {
    return <img src={useBaseUrl(src)} alt="" aria-hidden="true" className={className} />;
  };

const Icons = {
  welcome: require('@site/static/img/features/welcome.svg').default,
  motivation: require('@site/static/img/features/motivation.svg').default,
  py: require('@site/static/img/features/py.svg').default,
  cloud: require('@site/static/img/features/cloud.svg').default,
  devsecops: require('@site/static/img/features/devsecops.svg').default,
  linux: require('@site/static/img/features/linux.svg').default,
  pentest: require('@site/static/img/features/pentest.svg').default,
  juice: require('@site/static/img/features/juice.svg').default,
  xss: require('@site/static/img/features/xss.svg').default,
  password: require('@site/static/img/features/password.svg').default,
  portfolio: require('@site/static/img/features/portfolio.svg').default,
  law: require('@site/static/img/features/law.svg').default,
  // Img Icons
  tux: imgIcon('/img/docs/tux.svg'),
  git: imgIcon('/img/docs/git.svg'),
  docker: imgIcon('/img/docs/docker.svg'),
  devops: imgIcon('/img/docs/devops.svg'),
  server: imgIcon('/img/docs/v-server.svg'),
  python: imgIcon('/img/docs/python.svg'),
  docusaurus: imgIcon('/img/docs/docusaurus.svg'),
  security: imgIcon('/img/docs/security.svg'),
  baby: imgIcon('/img/docs/baby.svg'),
  minecraft: imgIcon('/img/docs/minecraft-server.svg'),
  wordpress: imgIcon('/img/docs/wordpress.svg'),
} satisfies Record<string, Icon>;

type CourseModule = {
  num: number;
  title: string;
  duration: string;
  Svg: Icon;
  status: Status;
  optional?: boolean;
};

const getCourseSchedule = (): CourseModule[] => [
  {num: 1, title: translate({id: 'course.m01.title', message: 'Welcome'}), duration: translate({id: 'course.duration.1day', message: '1 day'}), Svg: Icons.welcome, status: 'done'},
  {num: 2, title: translate({id: 'course.m02.title', message: 'Practical Motivation'}), duration: translate({id: 'course.duration.5days', message: '5 days'}), Svg: Icons.motivation, status: 'done'},
  {num: 3, title: translate({id: 'course.m03.title', message: 'Python Fundamentals'}), duration: translate({id: 'course.duration.2weeks', message: '2 weeks'}), Svg: Icons.py, status: 'done'},
  {num: 4, title: translate({id: 'course.m04.title', message: 'Cloud'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.cloud, status: 'in progress'},
  {num: 5, title: translate({id: 'course.m05.title', message: 'DevSecOps'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.devsecops, status: 'planned'},
  {num: 6, title: translate({id: 'course.m06.title', message: 'Linux'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.linux, status: 'planned'},
  {num: 7, title: translate({id: 'course.m07.title', message: 'Python for Penetration Testers'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.pentest, status: 'planned'},
  {num: 8, title: translate({id: 'course.m08.title', message: 'OWASP Juice Shop'}), duration: translate({id: 'course.duration.3.5weeks', message: '3.5 weeks'}), Svg: Icons.juice, status: 'planned'},
  {num: 9, title: translate({id: 'course.m09.title', message: 'Cross-Site Scripting'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.xss, status: 'planned'},
  {num: 10, title: translate({id: 'course.m10.title', message: 'Password Cracking'}), duration: translate({id: 'course.duration.1.5weeks', message: '1.5 weeks'}), Svg: Icons.password, status: 'planned'},
  {num: 11, title: translate({id: 'course.m11.title', message: 'Portfolio'}), duration: translate({id: 'course.duration.1week', message: '1 week'}), Svg: Icons.portfolio, status: 'planned'},
  {num: 12, title: translate({id: 'course.m12.title', message: 'Media Law'}), duration: translate({id: 'course.duration.3weeks', message: '3 weeks'}), Svg: Icons.law, status: 'planned', optional: true},
];

type FeatureItem = {
  label: string;
  title: string;
  Svg: Icon;
  status: Status;
  to?: string;
  /** Note cards: docs folder (URL path, without number prefixes) whose notes are counted
      and shown instead of the status badge */
  docsPath?: string;
  description: string;
};

const getFeatureList = (): FeatureItem[] => [
  {
    label: 'notes/linux',
    title: translate({id: 'notes.linux.title', message: 'Linux & Server Administration'}),
    Svg: Icons.tux,
    status: 'in progress',
    to: '/docs/category/linux',
    docsPath: '/docs/knowledge-base/linux',
    description: translate({id: 'notes.linux.description', message: 'The command line, users and permissions, services and logs: the foundation every hardened system is built on.'}),
  },
  {
    label: 'notes/git',
    title: translate({id: 'notes.git.title', message: 'Git & Version Control'}),
    Svg: Icons.git,
    status: 'in progress',
    to: '/docs/category/git',
    docsPath: '/docs/knowledge-base/git',
    description: translate({id: 'notes.git.description', message: 'Cloning, branching and the commit lifecycle, as the base for collaboration, code review and traceable changes.'}),
  },
  {
    label: 'notes/python',
    title: translate({id: 'notes.python.title', message: 'Python'}),
    Svg: Icons.python,
    status: 'in progress',
    to: '/docs/category/python',
    docsPath: '/docs/knowledge-base/python',
    description: translate({id: 'notes.python.description', message: 'Python fundamentals for automation and security scripting: syntax, data structures and the standard library, as the base for my own tools.'}),
  },
  {
    label: 'notes/devops',
    title: translate({id: 'notes.devops.title', message: 'DevOps & CI/CD'}),
    Svg: Icons.devops,
    status: 'in progress',
    to: '/docs/category/devops',
    docsPath: '/docs/knowledge-base/devops',
    description: translate({id: 'notes.devops.description', message: 'DevOps culture and automated pipelines with GitHub Actions, the place where security checks will run later.'}),
  },
  {
    label: 'notes/security',
    title: translate({id: 'notes.security.title', message: 'Security'}),
    Svg: Icons.security,
    status: 'in progress',
    to: '/docs/category/security',
    docsPath: '/docs/knowledge-base/security',
    description: translate({id: 'notes.security.description', message: 'Network, endpoint and cloud security, identity management and threat monitoring: an overview of the technologies that protect systems and data.'}),
  },
  {
    label: 'notes/containers',
    title: translate({id: 'notes.containers.title', message: 'Containers & Docker'}),
    Svg: Icons.docker,
    status: 'in progress',
    to: '/docs/category/container',
    docsPath: '/docs/knowledge-base/container',
    description: translate({id: 'notes.containers.description', message: 'Building images, running containers and understanding how they are isolated, before learning how to lock them down.'}),
  },
  {
    label: 'project/docusaurus-blog',
    title: translate({id: 'notes.docusaurus.title', message: 'Project: Docusaurus Blog'}),
    Svg: Icons.docusaurus,
    status: 'done',
    to: '/docs/projects/docusaurus/docusaurus-blog',
    description: translate({id: 'notes.docusaurus.description', message: 'This site: the Docusaurus template turned into my learning journal, with its own design, a course roadmap and a German translation.'}),
  },
  {
    label: 'project/v-server',
    title: translate({id: 'notes.vserver.title', message: 'Project: V-Server Setup'}),
    Svg: Icons.server,
    status: 'done',
    to: '/docs/projects/vserver/vserver-setup',
    description: translate({id: 'notes.vserver.description', message: 'My first cloud server from the Developer Akademie course: access, configuration and a first hardening pass.'}),
  },
  {
    label: 'project/baby-tools-world',
    title: translate({id: 'notes.babyToolsWorld.title', message: 'Project: Baby Tools World'}),
    Svg: Icons.baby,
    status: 'done',
    to: '/docs/projects/baby-tools-world/baby-tools-world-project',
    description: translate({id: 'notes.babyToolsWorld.description', message: 'A Django web shop for baby products from the Developer Akademie course: new features, clean code and running the app in a container.'}),
  },
  {
    label: 'project/minecraft-server',
    title: translate({id: 'notes.minecraftServer.title', message: 'Project: Minecraft Server'}),
    Svg: Icons.minecraft,
    status: 'in progress',
    to: '/docs/projects/minecraft-server/minecraft-server-project',
    description: translate({id: 'notes.minecraftServer.description', message: 'TBD'}),
  },
  {
    label: 'project/wordpress',
    title: translate({id: 'notes.wordpress.title', message: 'Project: Wordpress'}),
    Svg: Icons.wordpress,
    status: 'planned',
    to: '/docs/projects/wordpress/wordpress-project',
    description: translate({id: 'notes.wordpress.description', message: 'TBD'}),
  },
];

/* ------------------------------------------------------------------ */

const statusClass: Record<Status, string> = {
  done: styles.statusDone,
  'in progress': styles.statusProgress,
  planned: styles.statusPlanned,
};

const cardStatusClass: Record<Status, string | undefined> = {
  done: undefined,
  'in progress': styles.activeCard,
  planned: styles.cardPlanned,
};

function statusLabel(status: Status): string {
  switch (status) {
    case 'done':
      return translate({id: 'status.done', message: 'done'});
    case 'in progress':
      return translate({id: 'status.inProgress', message: 'in progress'});
    default:
      return translate({id: 'status.planned', message: 'planned'});
  }
}

function StatusBadge({status}: {status: Status}) {
  return <span className={clsx(styles.status, statusClass[status])}>{statusLabel(status)}</span>;
}

/** Counts the notes (doc pages) below a docs folder, in the current language. */
function useNoteCount(docsPath: string | undefined): number | undefined {
  const allDocs = useAllDocsData();
  const base = useBaseUrl(docsPath ?? '/').replace(/\/$/, '');
  if (!docsPath) return undefined;
  const version = allDocs.default?.versions.find((v) => v.isLast) ?? allDocs.default?.versions[0];
  return (version?.docs ?? []).filter(
    (doc) => !doc.unlisted && (doc.path === base || doc.path.startsWith(`${base}/`)),
  ).length;
}

function NoteCountBadge({count}: {count: number}) {
  const {selectMessage} = usePluralForm();
  return (
    <span className={clsx(styles.status, styles.statusCount)}>
      {selectMessage(
        count,
        translate({id: 'notes.count', message: 'One note|{count} notes'}, {count}),
      )}
    </span>
  );
}

function ScheduleCard({num, title, duration, Svg, status, optional}: CourseModule) {
  return (
    <div className={clsx('col col--3', styles.col, styles.scheduleCol)}>
      <div
        className={clsx(
          styles.featureCard,
          styles.scheduleCard,
          optional && styles.optionalCard,
          cardStatusClass[status],
        )}>
        <div className={styles.cardHead}>
          <Svg className={clsx(styles.featureSvg, styles.featureSvgSmall)} aria-hidden="true" />
          <StatusBadge status={status} />
        </div>
        <span className={styles.module}>module_{String(num).padStart(2, '0')}</span>
        <Heading as="h3">{title}</Heading>
        <div className={styles.cardFoot}>
          <span className={styles.duration}>⏱ {duration}</span>
          {optional && (
            <span className={styles.optionalBadge}>
              <Translate id="course.optionalBadge">optional · exam voluntary</Translate>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Feature({label, title, Svg, status, to, docsPath, description}: FeatureItem) {
  const noteCount = useNoteCount(docsPath);
  const body = (
    <>
      <div className={styles.cardHead}>
        <Svg className={styles.featureSvg} aria-hidden="true" />
        {noteCount === undefined ? <StatusBadge status={status} /> : <NoteCountBadge count={noteCount} />}
      </div>
      <span className={styles.module}>{label}</span>
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
      {to && (
        <span className={styles.more}>
          <Translate id="notes.readMore">read notes</Translate> →
        </span>
      )}
    </>
  );

  const planned = status === 'planned' && styles.cardPlanned;
  return to ? (
    <Link to={to} className={clsx(styles.featureCard, styles.featureLink, planned)}>
      {body}
    </Link>
  ) : (
    <div className={clsx(styles.featureCard, planned)}>{body}</div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sliders for the documentation cards                                */
/*  Notes: 3 columns × 2 rows, Projects: 3 columns × 1 row.            */
/*  Cards fill column by column; scroll by column.                     */
/*  Tablet: 2 columns. Phone: one card, swipe.                         */
/* ------------------------------------------------------------------ */

function FeatureSlider({items, className}: {items: FeatureItem[]; className?: string}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () => {
      setAtStart(track.scrollLeft <= 1);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
    };
    update();
    track.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      track.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollByColumn = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.querySelector<HTMLElement>(`.${styles.slide}`);
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({left: direction * (slide.offsetWidth + gap), behavior: reduceMotion ? 'auto' : 'smooth'});
  };

  const hasOverflow = !(atStart && atEnd);

  return (
    <div className={clsx(styles.slider, className)}>
      <div ref={trackRef} className={styles.sliderTrack}>
        {items.map((props) => (
          <div key={props.label} className={styles.slide}>
            <Feature {...props} />
          </div>
        ))}
      </div>
      {hasOverflow && (
        <div className={styles.sliderNav}>
          <button
            type="button"
            className={styles.sliderButton}
            onClick={() => scrollByColumn(-1)}
            disabled={atStart}
            aria-label={translate({id: 'notes.slider.previous', message: 'Previous cards'})}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button
            type="button"
            className={styles.sliderButton}
            onClick={() => scrollByColumn(1)}
            disabled={atEnd}
            aria-label={translate({id: 'notes.slider.next', message: 'Next cards'})}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  const schedule = getCourseSchedule();
  const required = schedule.filter((m) => !m.optional);
  const done = required.filter((m) => m.status === 'done').length;
  const percent = Math.round((done / required.length) * 100);
  // newest first: the last entry in getFeatureList() comes first
  const features = getFeatureList().reverse();
  const notes = features.filter((f) => !f.label.startsWith('project/'));
  const projects = features.filter((f) => f.label.startsWith('project/'));

  return (
    <section className={styles.features}>
      <div className="container">
        {/* ---- Notes: own slider, two rows ---- */}
        <div className={styles.docsGroup}>
          <div className={styles.groupHead}>
            <Heading as="h2">
              <Translate id="notes.heading">Notes</Translate>
            </Heading>
            <p>
              <Translate id="notes.subheading">Knowledge base entries from the course.</Translate>
            </p>
          </div>
          <FeatureSlider items={notes} className={styles.sliderNotes} />
        </div>

        {/* ---- Projects: own slider, one row ---- */}
        <div className={styles.docsGroup}>
          <div className={styles.groupHead}>
            <Heading as="h2">
              <Translate id="projects.heading">Projects</Translate>
            </Heading>
            <p>
              <Translate id="projects.subheading">Hands-on projects from the course.</Translate>
            </p>
          </div>
          <FeatureSlider items={projects} className={styles.sliderProjects} />
        </div>

        {/* ---- Course schedule ---- */}
        <div className={clsx(styles.sectionHead, styles.sectionHeadSecond)}>
          {/*<span className={styles.eyebrow}>// roadmap</span>*/}
          <Heading as="h2">
            <Translate id="course.heading">Roadmap</Translate>
          </Heading>
          <p>
            <Translate id="course.subheading">
              What is done, what I am working on, and what comes next.
            </Translate>
          </p>
        </div>

        <div className={styles.progress}>
          <div className={styles.progressLabel}>
            <span>
              <Translate id="course.progress">progress</Translate>
            </span>
            <span>
              <Translate
                id="course.progressValue"
                values={{done, total: required.length, percent}}>
                {'{done}/{total} modules · {percent}%'}
              </Translate>
            </span>
          </div>
          <div className={styles.progressTrack}>
            <div className={styles.progressBar} style={{width: `${percent}%`}} />
          </div>
        </div>

        <div className="row">
          {schedule.map((m) => (
            <ScheduleCard key={m.num} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
