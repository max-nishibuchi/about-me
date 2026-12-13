import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { person } from '../data/person';

const parseDate = (value: string): Date => {
  const [y, m = '01', d = '01'] = value.split('-');
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
};

export async function GET(context: APIContext) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const siteBase = new URL(`${base}/`, context.site);
  const feedUrl = new URL('rss.xml', siteBase).href;

  const [publications, timeline, institutions] = await Promise.all([
    getCollection('publications'),
    getCollection('timeline'),
    getCollection('institutions'),
  ]);

  const instNames = new Map(institutions.map((i) => [i.id, i.data.name]));

  const pubItems = publications.map((p) => {
    const pubDate = p.data.date
      ? parseDate(p.data.date)
      : new Date(Date.UTC(p.data.year, 0, 1));
    const link =
      p.data.url ?? new URL(`publications/#pub-${p.id}`, siteBase).href;
    const venuePart = p.data.venue
      ? `${p.data.venue} (${p.data.year}).`
      : `(${p.data.year}).`;
    const authorsText = p.data.authors.join(', ').replace(/\.$/, '');
    const description = `${authorsText}. ${venuePart}`;

    return {
      title: p.data.title,
      link,
      pubDate,
      description,
      categories: ['Publication'],
      customData: `<guid isPermaLink="false">publication:${p.id}</guid>`,
      _sortKind: 0,
      _order: 0,
    };
  });

  const timelineItems = timeline.map((e) => {
    const institutionName = instNames.get(e.data.institution) ?? e.data.institution;
    const pubDate = parseDate(e.data.end ?? e.data.start);
    const link = new URL(`#project-${e.id}`, siteBase).href;
    const contextLabel = e.data.org
      ? `${institutionName} (${e.data.org})`
      : institutionName;
    const description = `${contextLabel}: ${e.data.blurb}`;

    return {
      title: e.data.title,
      link,
      pubDate,
      description,
      categories: ['Experience', institutionName],
      customData: `<guid isPermaLink="false">timeline:${e.id}</guid>`,
      _sortKind: 1,
      _order: e.data.order ?? 999,
    };
  });

  const items = [...pubItems, ...timelineItems]
    .sort((a, b) => {
      const timeDiff = b.pubDate.getTime() - a.pubDate.getTime();
      if (timeDiff !== 0) return timeDiff;
      if (a._sortKind !== b._sortKind) return a._sortKind - b._sortKind;
      return a._order - b._order;
    })
    .map(({ _sortKind, _order, ...item }) => item);

  return rss({
    title: person.name,
    description: `Publications and research updates from ${person.name} (George M. Nishibuchi).`,
    site: siteBase,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    stylesheet: `${base}/rss/styles.xsl`,
    customData: `<language>en-us</language><atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    items,
  });
}
