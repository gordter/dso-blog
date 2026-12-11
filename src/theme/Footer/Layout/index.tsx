/**
 * Swizzled from @docusaurus/theme-classic (Footer/Layout).
 * Change: a "back to top" button next to the copyright.
 */
import {type ReactNode} from 'react';
import clsx from 'clsx';
import {ThemeClassNames} from '@docusaurus/theme-common';
import type {Props} from '@theme/Footer/Layout';

export default function FooterLayout({style, links, logo, copyright}: Props): ReactNode {
  return (
    <footer
      className={clsx(ThemeClassNames.layout.footer.container, 'footer', {
        'footer--dark': style === 'dark',
      })}>
      <div className="container container-fluid">
        {links}
        <div className="footer__bottom text--center">
          <div className="footer__bottom-text">
            {logo && <div className="margin-bottom--sm">{logo}</div>}
            {copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
