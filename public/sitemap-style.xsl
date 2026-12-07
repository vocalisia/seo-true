<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/">
<html>
<head>
  <title>Sitemap — SEO-True</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0f0a1e; color: #e2e8f0; padding: 32px; }
    .header { max-width: 1100px; margin: 0 auto 24px; }
    .header h1 { font-size: 28px; font-weight: 800; }
    .header h1 span { background: linear-gradient(90deg, #818cf8, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .header p { color: #94a3b8; font-size: 14px; margin-top: 6px; }
    .stats { display: flex; gap: 16px; margin-top: 12px; }
    .stat { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 10px 16px; font-size: 13px; }
    .stat strong { color: #818cf8; }
    table { width: 100%; max-width: 1100px; margin: 0 auto; border-collapse: collapse; font-size: 13px; }
    th { background: rgba(129,140,248,0.15); color: #a5b4fc; text-align: left; padding: 10px 14px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid rgba(255,255,255,0.1); }
    td { padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.05); }
    tr:hover td { background: rgba(255,255,255,0.03); }
    a { color: #818cf8; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .priority { display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 600; }
    .p-high { background: rgba(34,197,94,0.15); color: #4ade80; }
    .p-med { background: rgba(129,140,248,0.15); color: #a5b4fc; }
    .p-low { background: rgba(148,163,184,0.1); color: #94a3b8; }
    .lang { display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 700; }
    .lang-fr { background: rgba(59,130,246,0.15); color: #60a5fa; }
    .lang-en { background: rgba(249,115,22,0.15); color: #fb923c; }
    .footer { max-width: 1100px; margin: 24px auto 0; text-align: center; color: #475569; font-size: 12px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Sitemap <span>SEO-True</span></h1>
    <p>Plan du site XML pour les moteurs de recherche et les systemes IA</p>
    <div class="stats">
      <div class="stat"><strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> URLs</div>
      <div class="stat">Derniere MAJ : <strong><xsl:value-of select="sitemap:urlset/sitemap:url[1]/sitemap:lastmod"/></strong></div>
    </div>
  </div>
  <table>
    <tr>
      <th>URL</th>
      <th>Langue</th>
      <th>Priorite</th>
      <th>Frequence</th>
      <th>Derniere modification</th>
    </tr>
    <xsl:for-each select="sitemap:urlset/sitemap:url">
      <tr>
        <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
        <td>
          <xsl:choose>
            <xsl:when test="xhtml:link/@hreflang='en'"><span class="lang lang-en">EN</span></xsl:when>
            <xsl:when test="xhtml:link/@hreflang='fr'"><span class="lang lang-fr">FR</span></xsl:when>
            <xsl:otherwise>—</xsl:otherwise>
          </xsl:choose>
        </td>
        <td>
          <xsl:choose>
            <xsl:when test="sitemap:priority >= 0.8"><span class="priority p-high"><xsl:value-of select="sitemap:priority"/></span></xsl:when>
            <xsl:when test="sitemap:priority >= 0.7"><span class="priority p-med"><xsl:value-of select="sitemap:priority"/></span></xsl:when>
            <xsl:otherwise><span class="priority p-low"><xsl:value-of select="sitemap:priority"/></span></xsl:otherwise>
          </xsl:choose>
        </td>
        <td><xsl:value-of select="sitemap:changefreq"/></td>
        <td><xsl:value-of select="sitemap:lastmod"/></td>
      </tr>
    </xsl:for-each>
  </table>
  <div class="footer">Genere par SEO-True — seo-true.com</div>
</body>
</html>
</xsl:template>
</xsl:stylesheet>
