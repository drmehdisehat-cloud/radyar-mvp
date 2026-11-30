'use strict';

// Verify an already-copied preview over an isolated HTTPS staging origin.
// This is a read-only HTTP check, not a copy, restore, deployment or release authorization.
const crypto = require('node:crypto');
const { isIP } = require('node:net');

const MAX_RESPONSE_BYTES = 1024 * 1024;
const PREVIEW_PATH = '/dadyar-preview/';
const PRODUCTION_HOSTS = new Set(['mehdisehat.ir', 'www.mehdisehat.ir']);
const HEX_SHA256 = /^[a-f0-9]{64}$/i;

function fail(message) {
  throw new Error(message);
}

function sha256(bytes) {
  return crypto.createHash('sha256').update(bytes).digest('hex');
}


function rejectLocalOnlyHostname(hostname, label) {
  const normalized = hostname.replace(/^\\[|\\]$/g, '').toLowerCase();
  const localOnly = isIP(normalized) !== 0 ||
    normalized === 'localhost' || normalized.endsWith('.localhost') ||
    normalized === 'local' || normalized.endsWith('.local') ||
    normalized === 'internal' || normalized.endsWith('.internal') ||
    normalized === 'home.arpa' || normalized.endsWith('.home.arpa') ||
    normalized === 'test' || normalized.endsWith('.test');
  if (localOnly) {
    fail(label + ' must use a public DNS hostname, not an IP literal or local-only name');
  }
}

function parseCanonicalHttpsOrigin(value, label) {
  if (typeof value !== 'string' || !value.trim()) fail(label + ' must be explicitly configured');
  let url;
  try { url = new URL(value); }
  catch { fail(label + ' is invalid'); }
  if (url.protocol !== 'https:') fail(label + ' must use HTTPS');
  if (url.username || url.password) fail(label + ' must not contain credentials');
  if (url.pathname !== '/' || url.search || url.hash) fail(label + ' must contain only an HTTPS origin, without path, query or fragment');
  const hostname = url.hostname.toLowerCase();
  rejectLocalOnlyHostname(hostname, label);
  if (hostname.endsWith('.') || hostname.split('.').some(labelPart => !labelPart)) {
    fail(label + ' hostname must use canonical DNS form without empty labels or a trailing root dot');
  }
  if (PRODUCTION_HOSTS.has(hostname) || hostname.endsWith('.mehdisehat.ir')) {
    fail(label + ' must not identify the production mehdisehat.ir host');
  }
  if (!hostname.includes('.')) fail(label + ' must be a fully-qualified staging hostname');
  return url;
}

function parseStagingUrl(value, expectedOriginValue) {
  if (typeof value !== 'string' || !value.trim()) fail('an isolated staging HTTPS URL is required');
  const expectedOrigin = parseCanonicalHttpsOrigin(expectedOriginValue, 'DADYAR_STAGING_ORIGIN');
  let url;
  try { url = new URL(value); }
  catch { fail('staging URL is invalid'); }
  if (url.protocol !== 'https:') fail('staging URL must use HTTPS');
  if (url.username || url.password) fail('staging URL must not contain credentials');
  if (url.search || url.hash) fail('staging URL must not contain a query or fragment');
  if (url.pathname !== PREVIEW_PATH) fail('staging URL path must be exactly ' + PREVIEW_PATH);
  const hostname = url.hostname.toLowerCase();
  rejectLocalOnlyHostname(hostname, 'staging URL');
  if (hostname.endsWith('.') || hostname.split('.').some(labelPart => !labelPart)) {
    fail('staging URL hostname must use canonical DNS form without empty labels or a trailing root dot');
  }
  if (PRODUCTION_HOSTS.has(hostname) || hostname.endsWith('.mehdisehat.ir')) {
    fail('production mehdisehat.ir is not an isolated staging target');
  }
  if (url.origin !== expectedOrigin.origin) {
    fail('staging URL origin does not exactly match the owner-pinned DADYAR_STAGING_ORIGIN');
  }
  return url;
}

function cspMetaContent(html) {
  // Preserve offsets while ignoring markup inside HTML comments: a commented-out
  // CSP tag is not enforced by the browser and must never count as evidence.
  const scanHtml = html.replace(/<!--[\s\S]*?(?:-->|$)/g, comment => ' '.repeat(comment.length));
  const policies = [];
  for (const match of scanHtml.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = match[0];
    const attributes = Object.create(null);
    const attributeQuotes = Object.create(null);
    const attributePattern = /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    for (const attribute of tag.slice(5, -1).matchAll(attributePattern)) {
      const name = attribute[1].toLowerCase();
      if (Object.prototype.hasOwnProperty.call(attributes, name)) {
        fail('CSP meta tag must not contain duplicate attributes: ' + name);
      }
      attributes[name] = attribute[2] ?? attribute[3] ?? attribute[4] ?? '';
      attributeQuotes[name] = attribute[2] !== undefined ? '"' : attribute[3] !== undefined ? "'" : null;
    }
    if (String(attributes['http-equiv'] || '').toLowerCase() === 'content-security-policy') {
      policies.push({ tag, index: match.index, attributes, attributeQuotes });
    }
  }
  if (policies.length !== 1) {
    fail(policies.length ? 'exactly one CSP meta policy is required' : 'deny-by-default CSP meta policy is missing');
  }

  const { index, attributes, attributeQuotes } = policies[0];
  const headOpen = /<head\b[^>]*>/i.exec(scanHtml);
  if (!headOpen) fail('CSP meta policy must be inside document head');
  const headContentStart = headOpen.index + headOpen[0].length;
  const headClosePattern = /<\/head\s*>/ig;
  headClosePattern.lastIndex = headContentStart;
  const headClose = headClosePattern.exec(scanHtml);
  if (!headClose || index < headContentStart || index >= headClose.index) {
    fail('CSP meta policy must be inside document head');
  }

  const firstProtectedContent = [...scanHtml.matchAll(/<(?:title|style|script|noscript|template|body)\b/gi)]
    .reduce((first, item) => first === null || item.index < first ? item.index : first, null);
  if (firstProtectedContent !== null && index > firstProtectedContent) {
    fail('CSP meta policy must precede all title, style, script, noscript, template and body content');
  }

  // A double-quoted value is required because the CSP itself contains single quotes.
  if (!Object.prototype.hasOwnProperty.call(attributes, 'content') || attributeQuotes.content !== '"') {
    fail('CSP meta content must use a double-quoted content attribute');
  }
  return attributes.content;
}

function cspDirectives(html) {
  const content = cspMetaContent(html);
  const directives = Object.create(null);
  for (const part of content.split(';')) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) continue;
    const name = tokens[0].toLowerCase();
    // CSP ignores later duplicate directives; accepting the last one here could
    // make this verifier disagree with the browser's effective first directive.
    if (Object.prototype.hasOwnProperty.call(directives, name)) {
      fail('CSP directive must not be duplicated: ' + name);
    }
    directives[name] = tokens.slice(1);
  }
  return directives;
}

function assertOfflinePreviewHtml(html) {
  if (!/^\s*<!doctype html>/i.test(html)) fail('preview must be a complete HTML document');
  if (!/<html\s+lang=["']fa["']\s+dir=["']rtl["']/i.test(html)) fail('Persian RTL document marker is missing');
  if (!/<meta\s+name=["']robots["']\s+content=["']noindex,nofollow,noarchive["']/i.test(html)) {
    fail('no-index preview metadata is missing');
  }
  if (!/<meta\s+name=["']referrer["']\s+content=["']no-referrer["']/i.test(html)) {
    fail('no-referrer preview metadata is missing');
  }
  if (!/<meta\s+name=["']viewport["']\s+content=["']width=device-width,initial-scale=1["']/i.test(html)) {
    fail('mobile viewport metadata is missing');
  }
  if (!/id=["']free-question["']/.test(html) || !/id=["']export-ack["']/.test(html) ||
      !/<button\b[^>]*id=["']download["'][^>]*\sdisabled(?:\s|>|=)/i.test(html)) {
    fail('free-question and approval-gated report controls are incomplete');
  }
  if (/<form\b/i.test(html)) fail('offline preview must not submit forms');
  if (/<meta\b[^>]*\bhttp-equiv\s*=\s*["']?refresh\b/i.test(html)) fail('offline preview must not trigger meta refresh navigation');
  if (/<(?:a|area)\b[^>]*\bhref\s*=/i.test(html)) fail('offline preview must not contain navigable links');
  if (/<(?:iframe|object|embed|base)\b/i.test(html)) fail('offline preview must not contain frames, embedded documents or base URL overrides');
  if (/<(?:link|iframe|img|audio|video|source|track|object|embed|base)\b[^>]*\b(?:src|href|data|poster|srcset)\s*=/i.test(html)) {
    fail('offline preview must not load external resources');
  }
  if (/@import\s|url\(\s*["']?\s*(?:https?:|\/\/)/i.test(html)) {
    fail('offline preview must not load remote CSS resources');
  }

  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const styles = [...html.matchAll(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi)];
  if (scripts.length !== 1 || styles.length !== 1) fail('preview must have exactly one inline script and one inline style');
  if (/\bsrc\s*=/i.test(scripts[0][1]) || /\bhref\s*=/i.test(styles[0][1])) {
    fail('preview script and style must be self-contained');
  }

  const forbidden = [
    /\bfetch\s*\(/i, /\bXMLHttpRequest\b/i, /\bWebSocket\b/i,
    /\bEventSource\b/i, /\bsendBeacon\b/i, /\bimportScripts\s*\(/i,
    /\bWebTransport\b/i, /\bSharedWorker\b/i, /\bserviceWorker\b/i,
    /\bRTCPeerConnection\b/i, /\bwebkitRTCPeerConnection\b/i,
    /\bRTCDataChannel\b/i, /\bnavigator\s*\.\s*(?:bluetooth|usb|serial|hid)\b/i,
    /\blocalStorage\b/i, /\bsessionStorage\b/i, /\bindexedDB\b/i,
    /\bdocument\s*\.\s*cookie\b/i, /\bcaches\s*\.\s*open\b/i,
    /\b(?:window|document|globalThis|self|top|parent)\s*\.\s*location\b/i,
    /\blocation\s*(?:\.|=)/i,
    /\b(?:window|globalThis|self)\s*\.\s*open\s*\(/i,
    /\b(?:window|document|globalThis|self|top|parent)\s*\[\s*['"]location['"]\s*\]/i,
    /\b(?:window|globalThis|self)\s*\[\s*['"]open['"]\s*\]\s*\(/i,
    /(?:^|[^\w$.])open\s*\(/i,
    /\bhistory\s*\.\s*(?:pushState|replaceState|go|back|forward)\s*\(/i
  ];
  for (const pattern of forbidden) {
    if (pattern.test(scripts[0][2])) fail('offline preview contains a forbidden network or storage API: ' + pattern);
  }

  const directives = cspDirectives(html);
  for (const name of ['default-src', 'connect-src', 'img-src', 'font-src', 'object-src', 'frame-src',
    'media-src', 'manifest-src', 'worker-src', 'child-src', 'form-action', 'base-uri']) {
    const values = directives[name] || [];
    if (values.length !== 1 || values[0] !== "'none'") fail('CSP directive must be exactly ' + name + " 'none'");
  }
  const scriptHash = "'sha256-" + crypto.createHash('sha256').update(scripts[0][2], 'utf8').digest('base64') + "'";
  const styleHash = "'sha256-" + crypto.createHash('sha256').update(styles[0][2], 'utf8').digest('base64') + "'";
  if (JSON.stringify(directives['script-src'] || []) !== JSON.stringify([scriptHash])) fail('CSP script hash does not match exact inline script bytes');
  if (JSON.stringify(directives['style-src'] || []) !== JSON.stringify([styleHash])) fail('CSP style hash does not match exact inline style bytes');
}

async function readBodyLimited(response, limit) {
  if (!response.body || typeof response.body.getReader !== 'function') fail('HTTP response body is unavailable');
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const item = await reader.read();
      if (item.done) break;
      const chunk = Buffer.from(item.value);
      total += chunk.length;
      if (total > limit) {
        await reader.cancel().catch(() => {});
        fail('HTTP preview response exceeds the 1 MiB safety limit');
      }
      chunks.push(chunk);
    }
  } finally {
    reader.releaseLock?.();
  }
  return Buffer.concat(chunks, total);
}

function requireResponseHeader(response, name) {
  const value = response.headers?.get?.(name);
  if (typeof value !== 'string' || !value.trim()) fail('staging response is missing the ' + name + ' security header');
  return value.trim();
}

function assertStagingSecurityHeaders(response, metaCsp) {
  const cacheControlDirectives = requireResponseHeader(response, 'cache-control')
    .split(',')
    .map(part => part.trim().toLowerCase())
    .filter(Boolean);
  if (cacheControlDirectives.some(directive => /^no-store\s*=/.test(directive))) {
    fail('HTTP Cache-Control no-store directive must not have a value');
  }
  if (cacheControlDirectives.filter(directive => directive === 'no-store').length !== 1) {
    fail('HTTP Cache-Control must include exactly one bare no-store directive');
  }

  if (requireResponseHeader(response, 'x-content-type-options').toLowerCase() !== 'nosniff') {
    fail('HTTP X-Content-Type-Options must be nosniff');
  }
  if (requireResponseHeader(response, 'referrer-policy').toLowerCase() !== 'no-referrer') {
    fail('HTTP Referrer-Policy must be no-referrer');
  }
  if (requireResponseHeader(response, 'x-frame-options').toLowerCase() !== 'deny') {
    fail('HTTP X-Frame-Options must be DENY');
  }

  const robots = requireResponseHeader(response, 'x-robots-tag')
    .split(/[,;\s]+/)
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);
  for (const directive of ['noindex', 'nofollow', 'noarchive']) {
    if (!robots.includes(directive)) fail('HTTP X-Robots-Tag must include ' + directive);
  }

  const headerCsp = requireResponseHeader(response, 'content-security-policy');
  if (headerCsp !== metaCsp) {
    fail('HTTP Content-Security-Policy must exactly match the reviewed meta policy');
  }
}

async function verifyStagingPreviewHttp(target, expectedSha256, options = {}) {
  const expectedOrigin = options.expectedOrigin || process.env.DADYAR_STAGING_ORIGIN;
  const url = parseStagingUrl(target, expectedOrigin);
  if (typeof expectedSha256 !== 'string' || !HEX_SHA256.test(expectedSha256) || /^0{64}$/i.test(expectedSha256)) {
    fail('a non-zero expected preview SHA-256 is required');
  }
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  if (typeof fetchImpl !== 'function') fail('Node.js fetch is unavailable');
  const timeoutMs = Number.isInteger(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : 8000;
  let response;
  try {
    response = await fetchImpl(url.href, {
      method: 'GET',
      redirect: 'manual',
      cache: 'no-store',
      headers: { accept: 'text/html' },
      signal: options.signal || AbortSignal.timeout(timeoutMs)
    });
  } catch {
    fail('staging HTTPS request failed or timed out');
  }
  if (response.status >= 300 && response.status < 400) fail('staging URL redirected; redirects are not accepted');
  if (response.status !== 200) fail('staging URL must return HTTP 200');
  const contentType = response.headers?.get?.('content-type') || '';
  if (!/^text\/html(?:\s*;|$)/i.test(contentType)) fail('staging response Content-Type must be text/html');
  if (response.headers?.get?.('set-cookie')) fail('staging preview must not set cookies');
  const bytes = await readBodyLimited(response, MAX_RESPONSE_BYTES);
  const actualSha256 = sha256(bytes);
  if (actualSha256.toLowerCase() !== expectedSha256.toLowerCase()) fail('served preview SHA-256 differs from the reviewed destination');
  const html = bytes.toString('utf8');
  assertOfflinePreviewHtml(html);
  assertStagingSecurityHeaders(response, cspMetaContent(html));
  if (response.url) {
    const finalUrl = new URL(response.url);
    if (finalUrl.origin !== url.origin || finalUrl.pathname !== url.pathname) fail('served preview URL differs from the requested staging path');
  }
  return Object.freeze({
    status: 'STAGING_HTTP_VERIFIED_NOT_DEPLOYED',
    url: url.origin + url.pathname,
    http_status: response.status,
    content_type: contentType,
    response_bytes: bytes.length,
    source_sha256: actualSha256,
    no_redirects: true,
    no_cookies: true,
    offline_preview_contract_verified: true,
    http_security_headers_verified: true,
    deployment_authorized: false,
    restore_proven: false
  });
}

if (require.main === module) {
  const [url, expectedSha256] = process.argv.slice(2);
  if (!url || !expectedSha256 || !process.env.DADYAR_STAGING_ORIGIN) {
    process.stderr.write('Usage: DADYAR_STAGING_ORIGIN=https://STAGING-HOST node scripts/verify-staging-preview-http.cjs https://STAGING-HOST/dadyar-preview/ EXPECTED_REVIEWED_SHA256\n');
    process.exitCode = 2;
  } else {
    verifyStagingPreviewHttp(url, expectedSha256)
      .then(result => process.stdout.write(JSON.stringify(result, null, 2) + '\n'))
      .catch(error => {
        process.stderr.write('STAGING_HTTP_NOT_VERIFIED: ' + String(error.message || 'verification_failed') + '\n');
        process.exitCode = 1;
      });
  }
}

module.exports = { verifyStagingPreviewHttp, assertOfflinePreviewHtml, parseStagingUrl, sha256 };
