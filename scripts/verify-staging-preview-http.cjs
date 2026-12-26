'use strict';

// Verify an already-copied preview over an isolated HTTPS staging origin.
// This is a read-only HTTP check, not a copy, restore, deployment or release authorization.
const crypto = require('node:crypto');
const { isIP } = require('node:net');
const dns = require('node:dns').promises;
const https = require('node:https');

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

const IPV4_NON_PUBLIC_CIDRS = [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24],
  ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16],
  ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24],
  ['224.0.0.0', 4], ['240.0.0.0', 4]
];

function ipv4Number(address) {
  if (isIP(address) !== 4) return null;
  const parts = address.split('.').map(Number);
  if (parts.length !== 4 || parts.some(part => !Number.isInteger(part) || part < 0 || part > 255)) return null;
  return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
}

function ipv4InCidr(addressNumber, network, prefix) {
  const networkNumber = ipv4Number(network);
  if (networkNumber === null) return true;
  const mask = (0xffffffff << (32 - prefix)) >>> 0;
  return (addressNumber & mask) >>> 0 === (networkNumber & mask) >>> 0;
}

function ipv6Words(address) {
  let value = String(address).toLowerCase();
  if (value.includes('%')) return null;
  if (value.includes('.')) {
    const lastColon = value.lastIndexOf(':');
    if (lastColon < 0) return null;
    const ipv4 = ipv4Number(value.slice(lastColon + 1));
    if (ipv4 === null) return null;
    const high = ((ipv4 >>> 16) & 0xffff).toString(16);
    const low = (ipv4 & 0xffff).toString(16);
    value = value.slice(0, lastColon + 1) + high + ':' + low;
  }
  const halves = value.split('::');
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
  const missing = 8 - left.length - right.length;
  if ((halves.length === 1 && missing !== 0) || (halves.length === 2 && missing < 1)) return null;
  const words = [...left, ...Array(missing).fill('0'), ...right]
    .map(part => /^[0-9a-f]{1,4}$/.test(part) ? Number.parseInt(part, 16) : Number.NaN);
  return words.length === 8 && words.every(Number.isInteger) ? words : null;
}

function isPublicStagingAddress(address, family) {
  const actualFamily = isIP(address);
  if (actualFamily !== family) return false;
  if (actualFamily === 4) {
    const number = ipv4Number(address);
    return number !== null && !IPV4_NON_PUBLIC_CIDRS.some(([network, prefix]) =>
      ipv4InCidr(number, network, prefix));
  }
  if (actualFamily === 6) {
    const words = ipv6Words(address);
    if (!words) return false;
    const first = words[0];
    const second = words[1];
    // Only global-unicast 2000::/3 is eligible. Exclude protocol assignments,
    // documentation, deprecated 6to4 and the 3fff::/20 documentation range.
    if ((first & 0xe000) !== 0x2000) return false;
    if (first === 0x2001 && (second <= 0x01ff || second === 0x0db8)) return false;
    if (first === 0x2002) return false;
    if (first === 0x3fff && second <= 0x0fff) return false;
    return true;
  }
  return false;
}

async function resolvePublicStagingAddresses(hostname, lookupImpl = dns.lookup) {
  let records;
  try {
    records = await lookupImpl(hostname, { all: true, verbatim: true });
  } catch {
    fail('staging hostname DNS lookup failed');
  }
  if (!Array.isArray(records) || records.length === 0) {
    fail('staging hostname did not resolve to any address');
  }
  const unique = new Map();
  for (const record of records) {
    if (!record || typeof record.address !== 'string') {
      fail('staging hostname returned an invalid DNS address record');
    }
    const family = Number(record.family) || isIP(record.address);
    if (!isPublicStagingAddress(record.address, family)) {
      fail('staging hostname resolved to a non-public or reserved IP address');
    }
    unique.set(family + ':' + record.address, Object.freeze({ address: record.address, family }));
  }
  return Object.freeze([...unique.values()]);
}

function createPinnedLookup(expectedHostname, addresses) {
  const expected = String(expectedHostname).toLowerCase();
  return (hostname, options, callback) => {
    if (typeof options === 'function') {
      callback = options;
      options = {};
    }
    if (typeof callback !== 'function') throw new TypeError('DNS lookup callback is required');
    if (String(hostname).toLowerCase() !== expected) {
      return process.nextTick(callback, new Error('unexpected hostname lookup'));
    }
    const family = options && Number(options.family) || 0;
    const candidates = addresses.filter(item => !family || item.family === family);
    if (candidates.length === 0) {
      return process.nextTick(callback, new Error('no pinned address for requested family'));
    }
    if (options && options.all) {
      return process.nextTick(callback, null, candidates.map(item => ({ address: item.address, family: item.family })));
    }
    return process.nextTick(callback, null, candidates[0].address, candidates[0].family);
  };
}

async function requestPinnedHttps(url, options = {}) {
  const addresses = await resolvePublicStagingAddresses(url.hostname, options.lookupImpl || dns.lookup);
  const timeoutMs = Number.isInteger(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : 8000;
  const signal = options.signal || AbortSignal.timeout(timeoutMs);
  if (signal.aborted) fail('staging HTTPS request was aborted before connection');
  return new Promise((resolve, reject) => {
    let request;
    let settled = false;
    const cleanup = () => signal.removeEventListener('abort', onAbort);
    const finish = (error, value) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (error) reject(error);
      else resolve(value);
    };
    const onAbort = () => {
      request?.destroy();
      finish(new Error('staging HTTPS request was aborted'));
    };
    signal.addEventListener('abort', onAbort, { once: true });
    try {
      const requestImpl = options.requestImpl || https.request;
      request = requestImpl(url, {
        method: 'GET',
        agent: false,
        servername: url.hostname,
        lookup: createPinnedLookup(url.hostname, addresses),
        headers: { accept: 'text/html', 'accept-encoding': 'identity' },
        maxHeaderSize: 16 * 1024
      }, response => {
        const encoding = String(response.headers?.['content-encoding'] || '').trim().toLowerCase();
        if (encoding && encoding !== 'identity') {
          response.destroy?.();
          finish(new Error('staging response used an unexpected content encoding'));
          return;
        }
        const chunks = [];
        let total = 0;
        let oversized = false;
        response.on('data', chunk => {
          if (settled || oversized) return;
          const bytes = Buffer.from(chunk);
          total += bytes.length;
          if (total > MAX_RESPONSE_BYTES) {
            oversized = true;
            response.destroy?.();
            request?.destroy();
            finish(new Error('staging response exceeds the 1 MiB safety limit'));
            return;
          }
          chunks.push(bytes);
        });
        response.on('end', () => {
          if (settled || oversized) return;
          try {
            const headers = new Headers();
            for (const [name, value] of Object.entries(response.headers || {})) {
              if (value === undefined) continue;
              if (Array.isArray(value)) headers.set(name, value.map(String).join(', '));
              else headers.set(name, String(value));
            }
            const status = Number(response.statusCode) || 0;
            const body = [204, 205, 304].includes(status) ? null : Buffer.concat(chunks, total);
            finish(null, new Response(body, { status, headers }));
          } catch {
            finish(new Error('staging HTTPS response could not be normalized'));
          }
        });
        response.on('error', () => finish(new Error('staging HTTPS response failed')));
      });
      request.on('error', () => finish(new Error('staging HTTPS request failed')));
      request.setTimeout(timeoutMs, () => {
        request.destroy();
        finish(new Error('staging HTTPS request timed out'));
      });
      request.end();
    } catch {
      finish(new Error('staging HTTPS request could not be started'));
    }
  });
}


function rejectLocalOnlyHostname(hostname, label) {
  const normalized = hostname.replace(/^\[|\]$/g, '').toLowerCase();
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

function parseCspDirectives(content) {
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

function cspDirectives(html) {
  return parseCspDirectives(cspMetaContent(html));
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
  if (Object.prototype.hasOwnProperty.call(directives, 'frame-ancestors')) {
    fail('frame-ancestors must be enforced by the HTTP CSP header, not the meta policy');
  }
  for (const name of ['default-src', 'connect-src', 'img-src', 'font-src', 'object-src', 'frame-src',
    'media-src', 'manifest-src', 'worker-src', 'child-src', 'form-action', 'base-uri']) {
    const values = directives[name] || [];
    if (values.length !== 1 || values[0] !== "'none'") fail('CSP directive must be exactly ' + name + " 'none'");
  }
  const scriptHash = "'sha256-" + crypto.createHash('sha256').update(scripts[0][2], 'utf8').digest('base64') + "'";
  const styleHash = "'sha256-" + crypto.createHash('sha256').update(styles[0][2], 'utf8').digest('base64') + "'";
  if (JSON.stringify(directives['script-src'] || []) !== JSON.stringify([scriptHash])) fail('CSP script hash does not match exact inline script bytes');
  if (JSON.stringify(directives['style-src'] || []) !== JSON.stringify([styleHash])) fail('CSP style hash does not match exact inline style bytes');

  // Element-specific directives may only repeat the exact reviewed hash policy.
  // Attribute-specific directives must be exactly 'none'; this permits the
  // stricter policy already used by the current preview without weakening hashes.
  const specificPolicies = [
    ['script-src-elem', [scriptHash]],
    ['style-src-elem', [styleHash]],
    ['script-src-attr', ["'none'"]],
    ['style-src-attr', ["'none'"]]
  ];
  for (const [name, expected] of specificPolicies) {
    if (Object.prototype.hasOwnProperty.call(directives, name) &&
        JSON.stringify(directives[name]) !== JSON.stringify(expected)) {
      fail('CSP directive must not override the reviewed script/style hash policy: ' + name);
    }
  }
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

  // HTTPS alone protects this request; HSTS also prevents a later browser
  // navigation from silently downgrading the isolated preview to HTTP.
  const hstsDirectives = requireResponseHeader(response, 'strict-transport-security')
    .split(';')
    .map(part => part.trim().toLowerCase())
    .filter(Boolean);
  const maxAgeDirectives = hstsDirectives.filter(part => part.startsWith('max-age='));
  if (maxAgeDirectives.length !== 1) {
    fail('HTTP Strict-Transport-Security must contain exactly one max-age directive');
  }
  const maxAgeMatch = /^max-age=(\d+)$/.exec(maxAgeDirectives[0]);
  if (!maxAgeMatch || !Number.isSafeInteger(Number(maxAgeMatch[1])) || Number(maxAgeMatch[1]) < 31536000) {
    fail('HTTP Strict-Transport-Security max-age must be at least 31536000 seconds');
  }
  const seenHstsFlags = new Set();
  for (const directive of hstsDirectives) {
    if (directive.startsWith('max-age=')) continue;
    if (directive !== 'includesubdomains' && directive !== 'preload') {
      fail('HTTP Strict-Transport-Security contains an unsupported directive');
    }
    if (seenHstsFlags.has(directive)) {
      fail('HTTP Strict-Transport-Security must not duplicate directives');
    }
    seenHstsFlags.add(directive);
  }

  if (requireResponseHeader(response, 'cross-origin-resource-policy').toLowerCase() !== 'same-origin') {
    fail('HTTP Cross-Origin-Resource-Policy must be same-origin');
  }

  const permissionEntries = new Map();
  const permissionParts = requireResponseHeader(response, 'permissions-policy').split(',');
  for (const part of permissionParts) {
    const match = /^([a-z][a-z0-9-]*)\s*=\s*(.*?)$/i.exec(part.trim());
    if (!match) fail('HTTP Permissions-Policy contains a malformed directive');
    const name = match[1].toLowerCase();
    if (permissionEntries.has(name)) fail('HTTP Permissions-Policy must not duplicate directives');
    permissionEntries.set(name, match[2].replace(/\s+/g, '').toLowerCase());
  }
  for (const feature of ['camera', 'microphone', 'geolocation']) {
    if (permissionEntries.get(feature) !== '()') {
      fail('HTTP Permissions-Policy must disable ' + feature);
    }
  }

  const disposition = response.headers?.get?.('content-disposition');
  if (disposition && disposition.trim().toLowerCase() !== 'inline') {
    fail('HTTP Content-Disposition must be absent or exactly inline');
  }

  const robots = requireResponseHeader(response, 'x-robots-tag')
    .split(/[,;\s]+/)
    .map(value => value.trim().toLowerCase())
    .filter(Boolean);
  for (const directive of ['noindex', 'nofollow', 'noarchive']) {
    if (!robots.includes(directive)) fail('HTTP X-Robots-Tag must include ' + directive);
  }

  const headerCsp = requireResponseHeader(response, 'content-security-policy');
  const metaDirectives = parseCspDirectives(metaCsp);
  const headerDirectives = parseCspDirectives(headerCsp);

  for (const [name, values] of Object.entries(metaDirectives)) {
    if (JSON.stringify(headerDirectives[name] || []) !== JSON.stringify(values)) {
      fail('HTTP CSP must preserve exact meta directive: ' + name);
    }
  }
  for (const name of Object.keys(headerDirectives)) {
    if (!Object.prototype.hasOwnProperty.call(metaDirectives, name) && name !== 'frame-ancestors') {
      fail('HTTP CSP contains an unreviewed additional directive: ' + name);
    }
  }
  if (JSON.stringify(headerDirectives['frame-ancestors'] || []) !== JSON.stringify(["'none'"])) {
    fail("HTTP CSP must include frame-ancestors 'none'");
  }
}

async function verifyStagingPreviewHttp(target, expectedSha256, options = {}) {
  const expectedOrigin = options.expectedOrigin || process.env.DADYAR_STAGING_ORIGIN;
  const url = parseStagingUrl(target, expectedOrigin);
  if (typeof expectedSha256 !== 'string' || !HEX_SHA256.test(expectedSha256) || /^0{64}$/i.test(expectedSha256)) {
    fail('a non-zero expected preview SHA-256 is required');
  }
  const timeoutMs = Number.isInteger(options.timeoutMs) && options.timeoutMs > 0 ? options.timeoutMs : 8000;
  const signal = options.signal || AbortSignal.timeout(timeoutMs);
  let response;
  try {
    if (typeof options.fetchImpl === 'function') {
      // Injected fetch is reserved for deterministic unit tests. Production uses
      // requestPinnedHttps so DNS answers are checked and pinned to the socket.
      response = await options.fetchImpl(url.href, {
        method: 'GET',
        redirect: 'manual',
        cache: 'no-store',
        headers: { accept: 'text/html' },
        signal
      });
    } else {
      response = await requestPinnedHttps(url, {
        timeoutMs,
        signal,
        lookupImpl: options.lookupImpl,
        requestImpl: options.requestImpl
      });
    }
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

module.exports = { verifyStagingPreviewHttp, assertOfflinePreviewHtml, parseStagingUrl, sha256, isPublicStagingAddress, resolvePublicStagingAddresses, createPinnedLookup, requestPinnedHttps };
