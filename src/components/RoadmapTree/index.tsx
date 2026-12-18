import type {ReactNode} from 'react';
import clsx from 'clsx';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * Skill tree: categories with nested items, connected by lines.
 *
 * Usage in MDX:
 *
 *   export const roadmap = [
 *     {label: 'Containers', children: [
 *       {label: 'Docker', level: 'necessary', done: true},
 *     ]},
 *   ];
 *
 *   <RoadmapTree items={roadmap} />
 *
 * `level` marks how important a topic is; it is shown as a coloured marker
 * on the connector line, outside the pill:
 *   necessary · recommended · optional
 * `done` turns the pill green and adds a check mark inside it.
 *
 * Every list below a category is ordered by level (necessary first); a group
 * without its own level ranks like its most important entry, ties keep the
 * original order. Categories stay in the order of the data.
 * `course` and `notes` are kept as data only.
 *
 * A list of anchor links to the categories is shown above the tree
 * (turn it off with toc={false}); each category gets an id from its label.
 */
export type RoadmapLevel = 'necessary' | 'recommended' | 'optional';

export type RoadmapNode = {
  label: string;
  level?: RoadmapLevel;
  done?: boolean;
  course?: boolean;
  notes?: boolean;
  children?: RoadmapNode[];
};

const LEVELS: RoadmapLevel[] = ['necessary', 'recommended', 'optional'];

/** a group without its own level ranks like its most important child */
const levelRank = (node: RoadmapNode): number =>
  node.level
    ? LEVELS.indexOf(node.level)
    : Math.min(LEVELS.length, ...(node.children ?? []).map(levelRank));

const sortNodes = (nodes: RoadmapNode[]): RoadmapNode[] =>
  nodes
    .map((node, index) => ({node, index, level: levelRank(node)}))
    .sort((a, b) => a.level - b.level || a.index - b.index)
    .map(({node}) => node);

const levelLabel = (level: RoadmapLevel): string =>
  ({
    necessary: translate({id: 'roadmap.level.necessary', message: 'Necessary'}),
    recommended: translate({id: 'roadmap.level.recommended', message: 'Recommended'}),
    optional: translate({id: 'roadmap.level.optional', message: 'Optional'}),
  })[level];

const levelClass = (level: RoadmapLevel): string =>
  ({
    necessary: styles.necessary,
    recommended: styles.recommended,
    optional: styles.optional,
  })[level];

function LevelIcon({level}: {level: RoadmapLevel}): ReactNode {
  return (
    <span
      className={clsx(styles.levelIcon, levelClass(level))}
      role="img"
      aria-label={`${levelLabel(level)}:`}
      title={levelLabel(level)}
    />
  );
}

function CheckIcon(): ReactNode {
  return (
    <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.5 12.5l5 5 10-11" />
    </svg>
  );
}

/** anchor id from a label: "Cloud (IaaS)" → "cloud-iaas", "Größere" → "grossere" */
const slug = (label: string): string =>
  label
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** list of anchor links to the categories */
function Toc({items}: {items: RoadmapNode[]}): ReactNode {
  return (
    <nav
      className={styles.toc}
      aria-label={translate({id: 'roadmap.toc', message: 'Categories'})}>
      <ul>
        {items.map((category) => (
          <li key={category.label}>
            <a href={`#${slug(category.label)}`}>{category.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** legend: covered + the three importance levels */
function Legend(): ReactNode {
  return (
    <div className={styles.legend}>
      <span className={clsx(styles.legendItem, styles.legendDone)}>
        <CheckIcon />
        {translate({id: 'roadmap.legend.done', message: 'Covered'})}
      </span>
      {LEVELS.map((level) => (
        <span key={level} className={styles.legendItem}>
          <span className={clsx(styles.levelIcon, levelClass(level))} aria-hidden="true" />
          {levelLabel(level)}
        </span>
      ))}
    </div>
  );
}

function Label({node}: {node: RoadmapNode}): ReactNode {
  return (
    <span className={clsx(node.done && styles.done)}>
      {node.level && <LevelIcon level={node.level} />}
      {node.done && (
        <>
          <CheckIcon />
          <span className={styles.srOnly}>
            {translate({id: 'roadmap.done', message: 'Done:'})}{' '}
          </span>
        </>
      )}
      {node.label}
    </span>
  );
}

function Branch({nodes}: {nodes: RoadmapNode[]}): ReactNode {
  return (
    <ul>
      {sortNodes(nodes).map((node) => (
        <li key={node.label}>
          <Label node={node} />
          {node.children && <Branch nodes={node.children} />}
        </li>
      ))}
    </ul>
  );
}

export default function RoadmapTree({
  items,
  legend = true,
  toc = true,
}: {
  items: RoadmapNode[];
  legend?: boolean;
  toc?: boolean;
}): ReactNode {
  return (
    <div>
      {toc && <Toc items={items} />}
      {legend && <Legend />}
      <ul className={styles.tree}>
        {items.map((category) => (
          <li key={category.label} id={slug(category.label)} className={styles.category}>
            <Label node={category} />
            {category.children && <Branch nodes={category.children} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
