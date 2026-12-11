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
 *     {label: 'Containers', children: [{label: 'Docker', done: true}]},
 *   ];
 *
 *   <RoadmapTree items={roadmap} />
 *
 * Every list is sorted automatically:
 *   1. done    – topics I have already covered (shown with a check mark)
 *   2. course  – topics of my course roadmap
 *   3. notes   – topics I have notes for in the knowledge base
 *   4. the rest
 * A group ranks like its best item; ties go to the group with more done
 * items, then to the original order.
 */
export type RoadmapNode = {
  label: string;
  done?: boolean;
  course?: boolean;
  notes?: boolean;
  children?: RoadmapNode[];
};

const ownRank = (node: RoadmapNode): number =>
  node.done ? 0 : node.course ? 1 : node.notes ? 2 : 3;

const rank = (node: RoadmapNode): number =>
  Math.min(ownRank(node), ...(node.children ?? []).map(rank));

/** share of done items in this node and everything below it */
function doneShare(node: RoadmapNode): number {
  const all: RoadmapNode[] = [];
  const walk = (n: RoadmapNode) => {
    all.push(n);
    n.children?.forEach(walk);
  };
  walk(node);
  return all.filter((n) => n.done).length / all.length;
}

const sortNodes = (nodes: RoadmapNode[]): RoadmapNode[] =>
  nodes
    .map((node, index) => ({node, index, rank: rank(node), share: doneShare(node)}))
    .sort((a, b) => a.rank - b.rank || b.share - a.share || a.index - b.index)
    .map(({node}) => node);

function Label({node}: {node: RoadmapNode}): ReactNode {
  return (
    <span className={clsx(node.done && styles.done)}>
      {node.done && (
        <>
          <svg className={styles.check} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4.5 12.5l5 5 10-11" />
          </svg>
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

export default function RoadmapTree({items}: {items: RoadmapNode[]}): ReactNode {
  return (
    <ul className={styles.tree}>
      {sortNodes(items).map((category) => (
        <li key={category.label} className={styles.category}>
          <Label node={category} />
          {category.children && <Branch nodes={category.children} />}
        </li>
      ))}
    </ul>
  );
}
