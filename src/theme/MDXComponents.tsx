import type {ComponentProps, ReactNode} from 'react';
import MDXComponents from '@theme-original/MDXComponents';

/**
 * Markdown tables
 * Every table in docs and blog posts gets a wrapper (styled in
 * src/css/content/tables.css): the table uses the full content width, and a
 * table wider than the page scrolls horizontally instead of being cut off.
 */
function Table(props: ComponentProps<'table'>): ReactNode {
  return (
    <div className="table-wrapper">
      <table {...props} />
    </div>
  );
}

export default {
  ...MDXComponents,
  table: Table,
};
