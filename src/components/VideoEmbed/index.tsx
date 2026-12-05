import {useState, type ReactNode} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * Privacy-friendly video embed (YouTube or Loom).
 * Nothing from the video provider loads until the visitor clicks play
 * ("click to load"), and YouTube runs via youtube-nocookie.com.
 *
 * Usage in MDX:
 *   <VideoEmbed provider="loom" id="abc123…" title="Walkthrough of my submission" />
 *   <VideoEmbed provider="youtube" id="dQw…" title="…" />
 * Leave `id` out to show a "video coming soon" placeholder.
 *
 * Loom:    https://www.loom.com/share/<id>     → id
 * YouTube: https://www.youtube.com/watch?v=<id> → id
 */
type Provider = 'youtube' | 'loom';

const embedUrl: Record<Provider, (id: string) => string> = {
  youtube: (id) => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
  loom: (id) => `https://www.loom.com/embed/${encodeURIComponent(id)}?autoplay=1&hideEmbedTopBar=true`,
};

const providerName: Record<Provider, string> = {youtube: 'YouTube', loom: 'Loom'};

export default function VideoEmbed({
  provider,
  id,
  title,
}: {
  provider: Provider;
  id?: string;
  title: string;
}): ReactNode {
  const [loaded, setLoaded] = useState(false);

  if (!id) {
    return (
      <div className={styles.frame}>
        <div className={styles.placeholder}>
          <span className={styles.label}>{title}</span>
          <span className={styles.note}>
            <Translate id="video.comingSoon">Video coming soon.</Translate>
          </span>
        </div>
      </div>
    );
  }

  if (loaded) {
    return (
      <div className={styles.frame}>
        <iframe
          className={styles.iframe}
          src={embedUrl[provider](id)}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  const name = providerName[provider];
  return (
    <div className={styles.frame}>
      <div className={styles.placeholder}>
        <button
          type="button"
          className={styles.play}
          onClick={() => setLoaded(true)}
          aria-label={translate(
            {id: 'video.play', message: 'Play video: {title}'},
            {title},
          )}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        </button>
        <span className={styles.label}>{title}</span>
        <span className={styles.note}>
          <Translate id="video.consent" values={{provider: name}}>
            {'Playing loads the video from {provider}, which may set cookies and process your data.'}
          </Translate>
        </span>
      </div>
    </div>
  );
}
