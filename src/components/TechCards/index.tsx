import {Children, cloneElement, isValidElement, type ReactElement, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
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
 *
 * Status per entry (the marker is removed, an icon is shown instead):
 *
 *   - [x] Done: topic is covered
 *   - [~] In progress: topic is currently studied
 *   - [ ] Planned: topic has not been looked at yet
 *
 * Entries without a marker keep the plain chevron bullet.
 * <TechLegend /> renders a small legend for the three icons.
 * With `href`, the whole card links to that page (e.g. the card's category page).
 * Long titles are cut to one line with "…"; the full title shows on hover.
 */
type Status = 'done' | 'progress' | 'planned';

const statusClass: Record<Status, string> = {
  done: styles.statusDone,
  progress: styles.statusProgress,
  planned: styles.statusPlanned,
};

function statusLabel(status: Status): string {
  switch (status) {
    case 'done':
      return translate({id: 'status.done', message: 'done'});
    case 'progress':
      return translate({id: 'status.inProgress', message: 'in progress'});
    default:
      return translate({id: 'status.planned', message: 'planned'});
  }
}

function StatusIcon({status}: {status: Status}): ReactNode {
  const label = statusLabel(status);
  return <span className={styles.statusIcon} role="img" aria-label={label} title={label} />;
}

/**
 * Finds list items that start with a status marker. `[x]` and `[ ]` arrive
 * as GFM checkboxes, `[~]` as plain text. Everything else is left as it is.
 */
function withStatus(node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement(child)) {
      return child;
    }
    const element = child as ReactElement<{children?: ReactNode; className?: string}>;
    const kids = Children.toArray(element.props.children);
    const [first] = kids;
    let status: Status | undefined;
    let rest = kids;

    if (isValidElement(first) && (first.props as {type?: string}).type === 'checkbox') {
      status = (first.props as {checked?: boolean}).checked ? 'done' : 'planned';
      rest = kids.slice(1);
    } else if (typeof first === 'string' && /^\[~\]/.test(first)) {
      status = 'progress';
      rest = [first.replace(/^\[~\]/, ''), ...kids.slice(1)];
    }

    if (status) {
      if (typeof rest[0] === 'string') {
        rest[0] = rest[0].replace(/^\s+/, '');
      }
      const className = [element.props.className, styles.item, statusClass[status]]
        .filter(Boolean)
        .join(' ');
      return cloneElement(element, {className}, <StatusIcon status={status} />, ...rest);
    }
    if (element.props.children) {
      return cloneElement(element, undefined, withStatus(element.props.children));
    }
    return element;
  });
}

export function TechLegend(): ReactNode {
  const items: Status[] = ['done', 'progress', 'planned'];
  return (
    <div className={styles.legend}>
      {items.map((status) => (
        <span key={status} className={`${styles.legendItem} ${statusClass[status]}`}>
          <StatusIcon status={status} />
          {statusLabel(status)}
        </span>
      ))}
    </div>
  );
}

export function TechGrid({children}: {children: ReactNode}): ReactNode {
  return <div className={styles.grid}>{children}</div>;
}

export function TechCard({
  title,
  href,
  children,
}: {
  title: string;
  href?: string;
  children: ReactNode;
}): ReactNode {
  const content = (
    <>
      <Heading as="h2" className={styles.title} title={title}>
        {title}
      </Heading>
      <div className={styles.body}>{withStatus(children)}</div>
    </>
  );
  return href ? (
    <Link to={href} className={`${styles.card} ${styles.cardLink}`}>
      {content}
    </Link>
  ) : (
    <section className={styles.card}>{content}</section>
  );
}
