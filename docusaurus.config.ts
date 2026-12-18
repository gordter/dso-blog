import {themes as prismThemes, type PrismTheme} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {config as dotenvconfig}  from "dotenv";

dotenvconfig();

const blogEnabled = (process.env.BLOG_ENABLED ?? 'true') === 'true'; // on unless set to something else
const gitRepoUrl = process.env.GIT_REPOSITORY_URL ?? 'https://github.com/gordter/dso-blog';

// Code block themes: keep the github / dracula token colors,
// but use backgrounds that match the cyber look of the site.
const cyberLightCodeTheme: PrismTheme = {
  ...prismThemes.github,
  plain: {
    ...prismThemes.github.plain,
    backgroundColor: '#f6f8fa',
  },
  // github's comment, number and keyword colours are too pale for WCAG AA (4.5:1);
  // later entries override earlier ones
  styles: [
    ...prismThemes.github.styles,
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#636c76', fontStyle: 'italic'}},
    {types: ['string', 'attr-value'], style: {color: '#b5115d'}},
    {types: ['entity', 'url', 'symbol', 'number', 'boolean', 'variable', 'constant', 'property', 'regex', 'inserted'], style: {color: '#007274'}},
    {types: ['atrule', 'attr-name'], style: {color: '#0369a1'}},
    {types: ['function', 'deleted'], style: {color: '#b3262f'}},
  ],
};

const cyberDarkCodeTheme: PrismTheme = {
  ...prismThemes.dracula,
  plain: {
    ...prismThemes.dracula.plain,
    color: '#d6e2ee',
    backgroundColor: '#111a28',
  },
};

const config: Config = {
  title: 'Gorden\'s DSO Learning Journal / Blog',
  tagline: 'tail -f devsecops-course.log',
  favicon: 'img/favicon/favicon.ico',

  url: process.env.DEPLOYMENT_URL ?? "https://gordter.github.io",
  baseUrl: process.env.BASE_URL ?? "/dso-blog/",

  organizationName: process.env.GITHUB_ORG,
  projectName: process.env.GITHUB_PROJECT,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // German translation lives in i18n/de/
  // Dev server per locale:  npm start -- --locale de
  // `npm run build` builds every locale (German under /de/)
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en-US'},
      de: {label: 'Deutsch', htmlLang: 'de-DE'},
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          //editUrl: `${gitRepoUrl}/blob/main`,
        },
        blog: blogEnabled ? 
          {
            showReadingTime: true,
            feedOptions: {
              type: ['rss', 'atom'],
              xslt: true,
            },
            //editUrl: `${gitRepoUrl}/blob/main`,
            onInlineTags: 'warn',
            onInlineAuthors: 'warn',
            onUntruncatedBlogPosts: 'warn',
          }
          : false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    // tints the browser UI on mobile (address bar, overscroll area)
    metadata: [{name: 'theme-color', content: '#070b12'}],
    navbar: {
      title: 'Home',
      logo: {
        alt: 'DSO Logo',
        src: 'img/logo.svg',          // shown in light mode
        srcDark: 'img/logo-dark.svg', // shown in dark mode
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
          className: 'navbar__item--main', // stays in the bar on mobile, not in the menu
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        //{
        //  type: 'docsVersionDropdown',
        //  position: 'right',
        //},
        {
          href: gitRepoUrl,
          label: 'Github',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Projects',
              to: '/docs/projects/overview',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: gitRepoUrl,
            },
            {
              label: 'Template',
              href: 'https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template',
            },
          ],
        },
      ],
      copyright: `<span class="footer__copyright-main">Copyright © ${new Date().getFullYear()} Gorden · All rights reserved.</span><br /><span class="footer__copyright-extended">(extended from the developer-akademie-starter)</span><br /><span class="footer__copyright-powered">powered by <a href="https://docusaurus.io" target="_blank" rel="noopener noreferrer">Docusaurus</a>.</span>`,
    },
    prism: {
      theme: cyberLightCodeTheme,
      darkTheme: cyberDarkCodeTheme,
      additionalLanguages: ['powershell', 'hcl', 'docker'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
    },
  } satisfies Preset.ThemeConfig,
};


if (blogEnabled) {
  (config.themeConfig?.navbar as any).items.push({to: '/blog', label: 'Blog', position: 'left', className: 'navbar__item--main'});
  (
    config.themeConfig?.footer as any
  ).links[0].items.push({
    to: '/blog',
    label: 'Blog',
  });
}

export default config;
