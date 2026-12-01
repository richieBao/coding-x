import {execFile} from 'node:child_process';
import {stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {promisify} from 'node:util';

const runGit = promisify(execFile);
const collections = [
  {id: 'default', sidebar: 'AppDevelopment', label: 'App Dev.'},
  {id: 'assets', sidebar: 'defaultSidebar', label: 'Asset'},
];

async function getUpdatedAt(siteDir, source) {
  const relativePath = source.replace(/^@site\//, '');
  const {stdout} = await runGit(
    'git', ['--literal-pathspecs', 'log', '-1', '--format=%ct', '--', relativePath],
    {cwd: siteDir},
  ).catch(() => ({stdout: ''}));
  const commitTime = Number(stdout.trim()) * 1000;
  return commitTime || (await stat(resolve(siteDir, relativePath))).mtimeMs;
}

export default function homepageReleases({siteDir}) {
  return {
    name: 'homepage-releases',
    async allContentLoaded({allContent, actions}) {
      const docsPlugins = allContent['docusaurus-plugin-content-docs'];
      const releases = await Promise.all(collections.flatMap(({id, sidebar, label}) => {
        const current = docsPlugins[id].loadedVersions.find(
          (version) => version.versionName === 'current',
        );
        const docs = current?.docs ?? [];
        return docs.filter(({sidebar: docSidebar, frontMatter}) => (
          docSidebar === sidebar && !frontMatter.draft && !frontMatter.unlisted &&
          frontMatter.homepage !== false
        )).map(async (doc) => ({
          title: doc.title,
          description: doc.description,
          permalink: doc.permalink,
          section: label,
          updatedAt: await getUpdatedAt(siteDir, doc.source),
          image: doc.frontMatter.homepage_image,
        }));
      }));

      releases.sort((a, b) => b.updatedAt - a.updatedAt || a.title.localeCompare(b.title));
      actions.setGlobalData(releases);
    },
  };
}
