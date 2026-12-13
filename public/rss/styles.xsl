<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom"
>
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> · RSS Feed</title>
        <style>
          :root {
            color-scheme: light dark;
            --bg: #e2e8ec;
            --surface: #f4f6f8;
            --border: #c3ced5;
            --fg: #14241c;
            --body: #2f3f37;
            --muted: #55655d;
            --link: #2b5a44;
            --accent: #f2b24a;
            --on-accent: #1a1410;
            --floor: #1e3a2e;
            --on-scene: #f3ead7;
            --on-scene-muted: #e2d7c1;
            --shadow: 0 1px 1px rgb(20 36 28 / 0.05), 0 12px 28px -14px rgb(20 36 28 / 0.32);
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #17120e;
              --surface: #1d2a22;
              --border: #33402f;
              --fg: #f0e7d4;
              --body: #cec6b3;
              --muted: #a49f8e;
              --link: #f2c470;
              --floor: #0b130f;
              --shadow: 0 1px 1px rgb(0 0 0 / 0.3), 0 14px 30px -14px rgb(0 0 0 / 0.7);
            }
          }
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            background: var(--bg);
            color: var(--body);
            font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            line-height: 1.65;
            -webkit-font-smoothing: antialiased;
          }
          a {
            color: var(--link);
            text-underline-offset: 0.2em;
            text-decoration-thickness: 1px;
          }
          a:focus-visible {
            outline: 2px solid var(--link);
            outline-offset: 3px;
            border-radius: 4px;
          }
          .band {
            background: var(--floor);
            color: var(--on-scene);
            padding: 3rem 1.5rem 2.75rem;
          }
          .band a {
            color: var(--on-scene);
          }
          .band a:focus-visible {
            outline-color: var(--accent);
          }
          .wrap {
            max-width: 56rem;
            margin: 0 auto;
          }
          .back {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-size: 0.925rem;
            font-weight: 600;
            color: var(--on-scene-muted);
            text-decoration: none;
            margin-bottom: 1.25rem;
          }
          .back:hover {
            color: var(--on-scene);
            text-decoration: underline;
          }
          h1 {
            margin: 0;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", serif;
            font-weight: 400;
            font-size: clamp(2rem, 5vw, 3.25rem);
            line-height: 1.05;
            letter-spacing: -0.015em;
            color: var(--on-scene);
          }
          .subtitle {
            margin: 0.85rem 0 0;
            max-width: 52ch;
            font-size: 1.075rem;
            color: var(--on-scene-muted);
          }
          main {
            padding: 2.25rem 1.5rem 4.5rem;
          }
          .cel {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: 6px;
            box-shadow: var(--shadow), inset 0 0 0 4px var(--surface),
              inset 0 0 0 5px color-mix(in oklab, var(--border) 70%, transparent);
          }
          .notice {
            padding: 1.25rem 1.5rem;
            margin-bottom: 2rem;
          }
          .notice p {
            margin: 0;
            font-size: 0.975rem;
          }
          .notice-title {
            font-weight: 600;
            color: var(--fg);
            margin-bottom: 0.35rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
          }
          .feed-url {
            margin-top: 0.75rem;
            display: inline-block;
            padding: 0.35rem 0.65rem;
            border-radius: 4px;
            border: 1px solid var(--border);
            background: var(--bg);
            color: var(--fg);
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.85rem;
            word-break: break-all;
          }
          .items {
            list-style: none;
            margin: 0;
            padding: 0;
            display: grid;
            gap: 1.15rem;
          }
          .item {
            padding: 1.4rem 1.6rem;
          }
          .meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem 0.75rem;
            font-size: 0.85rem;
            color: var(--muted);
            margin-bottom: 0.45rem;
          }
          .tag {
            display: inline-block;
            padding: 0.1rem 0.5rem;
            border-radius: 9999px;
            border: 1px solid var(--border);
            font-weight: 600;
            font-size: 0.78rem;
            color: var(--fg);
          }
          .item h2 {
            margin: 0;
            font-family: ui-serif, Georgia, Cambria, "Times New Roman", serif;
            font-weight: 400;
            font-size: 1.3rem;
            line-height: 1.3;
            color: var(--fg);
          }
          .item h2 a {
            color: inherit;
            text-decoration: none;
          }
          .item h2 a:hover {
            color: var(--link);
            text-decoration: underline;
          }
          .desc {
            margin: 0.55rem 0 0;
            font-size: 0.98rem;
            color: var(--body);
          }
        </style>
      </head>
      <body>
        <header class="band">
          <div class="wrap">
            <a class="back" href="{/rss/channel/link}">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" />
              </svg>
              Back to <xsl:value-of select="/rss/channel/title" />
            </a>
            <h1><xsl:value-of select="/rss/channel/title" /></h1>
            <p class="subtitle"><xsl:value-of select="/rss/channel/description" /></p>
          </div>
        </header>

        <main>
          <div class="wrap">
            <section class="cel notice" aria-label="About this RSS feed">
              <div class="notice-title">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 11a9 9 0 0 1 9 9" />
                  <path d="M4 4a16 16 0 0 1 16 16" />
                  <circle cx="5" cy="19" r="1.5" fill="currentColor" />
                </svg>
                <span>This is an RSS feed</span>
              </div>
              <p>
                Copy the URL below into any feed reader (such as Feedly, NetNewsWire, or Inoreader)
                to follow new publications and project updates automatically.
              </p>
              <xsl:if test="/rss/channel/atom:link/@href">
                <code class="feed-url"><xsl:value-of select="/rss/channel/atom:link/@href" /></code>
              </xsl:if>
            </section>

            <ol class="items">
              <xsl:for-each select="/rss/channel/item">
                <li class="cel item">
                  <div class="meta">
                    <xsl:if test="category[1]">
                      <span class="tag"><xsl:value-of select="category[1]" /></span>
                    </xsl:if>
                    <xsl:if test="pubDate">
                      <time><xsl:value-of select="substring(pubDate, 6, 11)" /></time>
                    </xsl:if>
                  </div>
                  <h2>
                    <a href="{link}">
                      <xsl:value-of select="title" />
                    </a>
                  </h2>
                  <xsl:if test="description">
                    <p class="desc"><xsl:value-of select="description" /></p>
                  </xsl:if>
                </li>
              </xsl:for-each>
            </ol>
          </div>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
