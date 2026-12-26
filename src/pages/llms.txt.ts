import type { APIRoute } from 'astro';
import { BOOK_LICENSE, books } from '../data/books';
import { services } from '../data/consulting';
import { crafts } from '../data/crafts';
import { aiPractice } from '../data/consulting';
import { network } from '../data/network';
import { SITE } from '../config/site';
import { theObject, uplift, upcoming } from '../data/games';
import { tools } from '../data/tools';

/** `/llms.txt` (https://llmstxt.org): the site for AI agents, built from the same data as the pages. */
export const GET: APIRoute = () => {
  const url = (path: string) => new URL(path, SITE.url).href;

  const body = `# ${SITE.legalName}

> Games, tools and books, made by one person in Florida: ${SITE.founder}.

${SITE.name} (SH&SH) is ${SITE.founder}'s company: one person, in Florida, from Puerto Rico. Every status below uses one vocabulary: Available, Free, In progress, Planned (with a date), Paused, Retired.

${crafts.map((craft) => `- ${craft.title} (${craft.status}): ${craft.body}`).join('\n')}

The company is one person with a wide network. When a project needs more than ${SITE.founder}, he brings in or introduces professionals he trusts in the areas where he is not the expert, in these fields: ${network.join(', ')}. When someone else does part of the work, he names them.

To get in touch, email ${SITE.email} or use the contact form at ${url('/contact')}; one person answers, in English or Spanish.

## Site

- [Home](${url('/')}): what SH&SH makes and the status of each
- [Games](${url('/games')}): Uplift, free to play in the browser, and the games in progress
- [Tools](${url('/tools')}): free, open-source tools, and the apps in progress
- [Children's Books](${url('/books')}): two free bilingual picture books
- [Cold-Process Soap](${url('/soap')}): planned for early 2027, and the sign-up for launch news
- [AI and Engineering Consulting](${url('/consulting')}): ${services.map((s) => s.title).join('; ')}; and the contact form
- [About](${url('/about')}): who is behind the company, and its values
- [Contact](${url('/contact')}): email, the contact form, and what to write about

## Games

- [${uplift.title}](https://uplifttowergame.com/llms.txt) (${uplift.status}, free to play): ${uplift.summary}
- [${theObject.title}](${theObject.href}) (${theObject.status}; ${theObject.where}): ${theObject.summary}
${upcoming.map((game) => `- ${game.title} (${game.status}; ${game.where}): ${game.summary}${game.href ? ` Site: ${game.href}` : ''}`).join('\n')}

## ${aiPractice.eyebrow}

${aiPractice.lead}

${aiPractice.points.map((p) => `- ${p.title}: ${p.body}`).join('\n')}

## Tools

${tools.map((tool) => `- ${tool.title} (${tool.status}; ${tool.meta}): ${tool.summary}${tool.href ? ` Open: ${tool.href}.` : ''}${tool.source ? ` Source: ${tool.source}.` : ''}`).join('\n')}

## Books

${books.map((book) => `- [${book.title} / ${book.titleEs}](${book.url}/llms.txt): ${book.summary}`).join('\n')}

${BOOK_LICENSE}

## Related

- [Projects](${SITE.founderUrl}/projects): the founder's own projects, including Lifesworn (https://lifesworn.com/llms.txt), his action RPG, which the company does not publish
- [${SITE.founder}](${SITE.founderUrl}/llms.txt): the founder's own site

## Optional

- [The SH&SH Logo](${url('/logo')}): an essay on the mark
- [Privacy Policy](${url('/privacy-policy')})
- [Terms of Service](${url('/terms-of-service')})
- [Product Disclaimers](${url('/product-disclaimers')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
