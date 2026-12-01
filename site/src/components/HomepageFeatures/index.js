import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const dateFormat = new Intl.DateTimeFormat('en', {dateStyle: 'medium', timeZone: 'Asia/Shanghai'});

function ReleaseCard({title, description, permalink, section, updatedAt, image}) {
  const imageUrl = useBaseUrl(image || '/img/programming.svg');

  return (
    <li>
      <Link to={permalink} className={styles.card}>
        <div className={styles.imageFrame}>
          <img src={imageUrl} alt="" loading="lazy" />
        </div>
        <div className={styles.cardBody}>
          <div className={styles.metadata}>
            <span>{section}</span>
            <time dateTime={new Date(updatedAt).toISOString()}>{dateFormat.format(updatedAt)}</time>
          </div>
          <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
          {description && <p className={styles.description}>{description}</p>}
        </div>
      </Link>
    </li>
  );
}

export default function HomepageFeatures() {
  const releases = usePluginData('homepage-releases');

  if (!releases.length) {
    return null;
  }

  return (
    <section className={styles.releases} aria-labelledby="latest-releases">
      <Heading as="h2" id="latest-releases">Latest Releases</Heading>
      <ul className={styles.grid}>
        {releases.map((release) => <ReleaseCard key={release.permalink} {...release} />)}
      </ul>
    </section>
  );
}
