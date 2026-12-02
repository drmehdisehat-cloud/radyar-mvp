'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { EventEmitter } = require('node:events');
const { verifyStagingPreviewHttp, assertOfflinePreviewHtml, sha256, isPublicStagingAddress, resolvePublicStagingAddresses, createPinnedLookup } = require('../scripts/verify-staging-preview-http.cjs');

const script = "'use strict'; document.getElementById('download').disabled = true;";
const style = 'body{direction:rtl}';
const hash = value => crypto.createHash('sha256').update(value).digest('base64');
function htmlWith(scriptBody = script, styleBody = style) {
  const csp = [
    "default-src 'none'", "connect-src 'none'", "img-src 'none'", "font-src 'none'",
    "object-src 'none'", "frame-src 'none'", "media-src 'none'", "manifest-src 'none'",
    "worker-src 'none'", "child-src 'none'", "script-src 'sha256-" + hash(scriptBody) + "'",
    "style-src 'sha256-" + hash(styleBody) + "'", "form-action 'none'", "base-uri 'none'"
  ].join('; ');
  return '<!doctype html><html lang="fa" dir="rtl"><head>' +
    '<meta name="robots" content="noindex,nofollow,noarchive">' +
    '<meta name="referrer" content="no-referrer">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta http-equiv="Content-Security-Policy" content="' + csp + '">' +
    '<style>' + styleBody + '</style></head><body>' +
    '<textarea id="free-question"></textarea><input id="export-ack" type="checkbox">' +
    '<button id="download" disabled>گزارش</button><script>' + scriptBody + '</script></body></html>';
}
function response(body, { status = 200, contentType = 'text/html; charset=utf-8', headers = {} } = {}) {
  const text = Buffer.isBuffer(body) ? body.toString('utf8') : String(body);
  const metaCsp = text.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]*)"/i)?.[1] || '';
  const securityHeaders = {
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
    'x-robots-tag': 'noindex, nofollow, noarchive',
    'x-frame-options': 'DENY',
    'strict-transport-security': 'max-age=31536000; includeSubDomains',
    'cross-origin-resource-policy': 'same-origin',
    'permissions-policy': 'camera=(), microphone=(), geolocation=()',
    'content-security-policy': metaCsp + "; frame-ancestors 'none'"
  };
  return new Response(body, { status, headers: { 'content-type': contentType, ...securityHeaders, ...headers } });
}
function fakeFetch(result, inspect) {
  return async (url, init) => {
    inspect?.(url, init);
    if (result instanceof Error) throw result;
    return result;
  };
}
const target = 'https://staging.example.invalid/dadyar-preview/';
const expectedOrigin = 'https://staging.example.invalid';
const currentPreview = fs.readFileSync(path.join(__dirname, '../dadyar-preview/index.html'), 'utf8');
const verify = (url, digest, options = {}) =>
  verifyStagingPreviewHttp(url, digest, { expectedOrigin, ...options });

test('current repository preview satisfies the strict live HTTP contract', () => {
  assert.doesNotThrow(() => assertOfflinePreviewHtml(currentPreview));
});

test('requires one active CSP meta policy in the head before styles, scripts and body content', () => {
  const base = htmlWith();
  const cspMatch = base.match(/<meta\b(?=[^>]*\bhttp-equiv="Content-Security-Policy")[^>]*>/i);
  assert.ok(cspMatch, 'fixture must contain a CSP meta tag');
  const cspTag = cspMatch[0];
  const content = cspTag.match(/\bcontent="([^"]*)"/i)?.[1];
  assert.ok(content, 'fixture CSP must have a double-quoted content value');

  const reorderedAttributes = base.replace(cspTag,
    '<meta content="' + content + '" http-equiv="Content-Security-Policy">');
  assert.doesNotThrow(() => assertOfflinePreviewHtml(reorderedAttributes));

  const afterStyle = base.replace(cspTag, '').replace('</head>', cspTag + '</head>');
  assert.throws(() => assertOfflinePreviewHtml(afterStyle),
    /CSP meta policy must precede all title, style, script, noscript, template and body content/);

  const outsideHead = base.replace(cspTag, '').replace('</head>', '</head>' + cspTag);
  assert.throws(() => assertOfflinePreviewHtml(outsideHead),
    /CSP meta policy must be inside document head/);

  const commentedOut = base.replace(cspTag, '<!--' + cspTag + '-->');
  assert.throws(() => assertOfflinePreviewHtml(commentedOut),
    /deny-by-default CSP meta policy is missing/);

  const fakeTitleTag = base.replace(cspTag, '').replace('<head>',
    '<head><title>' + cspTag + '</title>');
  assert.throws(() => assertOfflinePreviewHtml(fakeTitleTag),
    /CSP meta policy must precede all title, style, script, noscript, template and body content/);

  const duplicateAttribute = base.replace(cspTag, cspTag.replace(
    'http-equiv="Content-Security-Policy"',
    'http-equiv="Content-Security-Policy" HTTP-EQUIV="Content-Security-Policy"'));
  assert.throws(() => assertOfflinePreviewHtml(duplicateAttribute),
    /CSP meta tag must not contain duplicate attributes: http-equiv/);

  const duplicate = base.replace('</head>', cspTag + '</head>');
  assert.throws(() => assertOfflinePreviewHtml(duplicate),
    /exactly one CSP meta policy is required/);
});

test('rejects duplicate CSP directives instead of accepting a misleading last value', () => {
  const unsafe = htmlWith().replace("connect-src 'none'", "connect-src *; CONNECT-SRC 'none'");
  assert.throws(() => assertOfflinePreviewHtml(unsafe), /CSP directive must not be duplicated: connect-src/);
});

test('accepts strict attribute none policies and rejects element or attribute policies that weaken reviewed hashes', () => {
  const base = htmlWith();
  const scriptHash = "'sha256-" + hash(script) + "'";
  const styleHash = "'sha256-" + hash(style) + "'";
  const strictSpecificPolicies = base.replace(
    "script-src " + scriptHash + "; style-src " + styleHash,
    "script-src-elem " + scriptHash + "; script-src-attr 'none'; " +
      "style-src-elem " + styleHash + "; style-src-attr 'none'; " +
      "script-src " + scriptHash + "; style-src " + styleHash
  );
  assert.doesNotThrow(() => assertOfflinePreviewHtml(strictSpecificPolicies));

  for (const directive of [
    "script-src-elem 'unsafe-inline'",
    "script-src-elem *",
    "script-src-attr 'unsafe-inline'",
    "style-src-elem 'unsafe-inline'",
    "style-src-elem *",
    "style-src-attr 'unsafe-inline'"
  ]) {
    const unsafe = base.replace("style-src " + styleHash, directive + "; style-src " + styleHash);
    assert.throws(
      () => assertOfflinePreviewHtml(unsafe),
      /CSP directive must not override the reviewed script\/style hash policy/
    );
  }
});
test('verifies an exact offline preview served from the owner-pinned HTTPS origin', async () => {
  const html = htmlWith();
  const bytes = Buffer.from(html);
  let requested = false;
  const mixedCaseNoStore = response(bytes, { headers: { 'cache-control': 'No-Store' } });
  const mixedCaseResult = await verify(target, sha256(bytes), { fetchImpl: fakeFetch(mixedCaseNoStore) });
  assert.equal(mixedCaseResult.http_security_headers_verified, true);
  const result = await verify(target, sha256(bytes), {
    fetchImpl: fakeFetch(response(bytes), (url, init) => {
      requested = true;
      assert.equal(url, target);
      assert.equal(init.method, 'GET');
      assert.equal(init.redirect, 'manual');
      assert.equal(init.cache, 'no-store');
      assert.equal(init.headers.accept, 'text/html');
    })
  });
  assert.equal(requested, true);
  assert.equal(result.status, 'STAGING_HTTP_VERIFIED_NOT_DEPLOYED');
  assert.equal(result.http_status, 200);
  assert.equal(result.source_sha256, sha256(bytes));
  assert.equal(result.no_redirects, true);
  assert.equal(result.no_cookies, true);
  assert.equal(result.offline_preview_contract_verified, true);
  assert.equal(result.http_security_headers_verified, true);
  assert.equal(result.deployment_authorized, false);
  assert.equal(result.restore_proven, false);
});

test('fails closed before network access when the owner has not pinned a staging origin', async () => {
  const prior = process.env.DADYAR_STAGING_ORIGIN;
  delete process.env.DADYAR_STAGING_ORIGIN;
  try {
    await assert.rejects(
      verifyStagingPreviewHttp(target, 'a'.repeat(64), {
        fetchImpl: async () => { throw new Error('fetch must not run without owner pin'); }
      }),
      /DADYAR_STAGING_ORIGIN must be explicitly configured/
    );
  } finally {
    if (prior === undefined) delete process.env.DADYAR_STAGING_ORIGIN;
    else process.env.DADYAR_STAGING_ORIGIN = prior;
  }
});

test('requires an exact owner-pinned origin including host and port before network access', async () => {
  const fetchImpl = async () => { throw new Error('fetch must not run for an unpinned origin'); };
  for (const pinnedOrigin of [
    'https://other-staging.example.invalid',
    'https://staging.example.invalid:8443',
    'http://staging.example.invalid',
    'https://staging.example.invalid/private-path',
    'https://user:pass@staging.example.invalid',
    'https://mehdisehat.ir',
    'https://preview.mehdisehat.ir',
    'https://staging.example.invalid.'
  ]) {
    await assert.rejects(
      verifyStagingPreviewHttp(target, 'a'.repeat(64), { expectedOrigin: pinnedOrigin, fetchImpl })
    );
  }
});

test('rejects HTTP, production hosts, credentials, query strings, fragments and wrong paths before network access', async () => {
  const fetchImpl = async () => { throw new Error('fetch must not run'); };
  for (const url of [
    'http://staging.example.invalid/dadyar-preview/',
    'https://mehdisehat.ir/dadyar-preview/',
    'https://preview.mehdisehat.ir/dadyar-preview/',
    'https://mehdisehat.ir./dadyar-preview/',
    'https://preview.mehdisehat.ir./dadyar-preview/',
    'https://mehdisehat.ir。/dadyar-preview/',
    'https://mehdisehat.ir../dadyar-preview/',
    'https://user:pass@staging.example.invalid/dadyar-preview/',
    'https://staging.example.invalid/dadyar-preview/?x=1',
    'https://staging.example.invalid/dadyar-preview/#x',
    'https://staging.example.invalid/'
  ]) {
    await assert.rejects(verify(url, 'a'.repeat(64), { fetchImpl }));
  }
});

test('rejects missing or weakened staging security headers and a CSP header that differs from the page', async () => {
  const bytes = Buffer.from(htmlWith());
  const digest = sha256(bytes);
  const cases = [
    ['cache-control', 'public, max-age=300', /Cache-Control must include exactly one bare no-store directive/],
    ['cache-control', 'public, no-store=0', /Cache-Control no-store directive must not have a value/],
    ['cache-control', 'no-store, no-store', /Cache-Control must include exactly one bare no-store directive/],
    ['x-content-type-options', 'sniff', /X-Content-Type-Options must be nosniff/],
    ['referrer-policy', 'origin-when-cross-origin', /Referrer-Policy must be no-referrer/],
    ['x-frame-options', 'SAMEORIGIN', /X-Frame-Options must be DENY/],
    ['cross-origin-resource-policy', 'cross-origin', /Cross-Origin-Resource-Policy must be same-origin/],
    ['permissions-policy', 'camera=(self), microphone=(), geolocation=()', /Permissions-Policy must disable camera/],
    ['permissions-policy', 'camera=(), camera=(), microphone=(), geolocation=()', /must not duplicate directives/],
    ['strict-transport-security', 'max-age=0', /max-age must be at least 31536000 seconds/],
    ['strict-transport-security', 'max-age=abc', /max-age must be at least 31536000 seconds/],
    ['strict-transport-security', 'max-age=31536000; max-age=0', /exactly one max-age directive/],
    ['strict-transport-security', 'max-age=31536000; includeSubDomains; includeSubDomains', /must not duplicate directives/],
    ['strict-transport-security', 'max-age=31536000; unknown=value', /unsupported directive/],
    ['x-robots-tag', 'noindex, follow', /X-Robots-Tag must include nofollow/],
    ['content-security-policy', "default-src *", /HTTP CSP must preserve exact meta directive/]
  ];
  for (const [name, value, expectedError] of cases) {
    await assert.rejects(
      verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { headers: { [name]: value } })) }),
      expectedError
    );
  }
  for (const name of ['cache-control', 'x-content-type-options', 'referrer-policy',
    'x-frame-options', 'strict-transport-security', 'cross-origin-resource-policy',
    'permissions-policy', 'x-robots-tag', 'content-security-policy']) {
    await assert.rejects(
      verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { headers: { [name]: '' } })) }),
      new RegExp('missing the ' + name + ' security header')
    );
  }
});

test('HTTP CSP preserves every reviewed meta directive and adds frame-ancestors none', async () => {
  const html = htmlWith();
  const bytes = Buffer.from(html);
  const metaCsp = html.match(/<meta\b(?=[^>]*\bhttp-equiv="Content-Security-Policy")[^>]*\bcontent="([^"]*)"/i)?.[1];
  assert.ok(metaCsp);
  const cases = [
    [metaCsp, /frame-ancestors/],
    [metaCsp + "; frame-ancestors *", /frame-ancestors/],
    [metaCsp.replace("connect-src 'none'", "connect-src *") + "; frame-ancestors 'none'", /preserve exact meta directive: connect-src/],
    [metaCsp + "; require-trusted-types-for 'script'; frame-ancestors 'none'", /unreviewed additional directive: require-trusted-types-for/]
  ];
  for (const [policy, expected] of cases) {
    await assert.rejects(
      verify(target, sha256(bytes), {
        fetchImpl: fakeFetch(response(bytes, { headers: { 'content-security-policy': policy } }))
      }),
      expected
    );
  }
});

test('accepts absent or exact inline Content-Disposition and rejects attachment downloads', async () => {
  const bytes = Buffer.from(htmlWith());
  const digest = sha256(bytes);
  const inline = await verify(target, digest, {
    fetchImpl: fakeFetch(response(bytes, { headers: { 'content-disposition': 'inline' } }))
  });
  assert.equal(inline.status, 'STAGING_HTTP_VERIFIED_NOT_DEPLOYED');
  await assert.rejects(
    verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { headers: { 'content-disposition': 'attachment' } })) }),
    /Content-Disposition must be absent or exactly inline/
  );
});

test('rejects redirects, non-200 status, non-HTML responses and cookies', async () => {
  const bytes = Buffer.from(htmlWith());
  const digest = sha256(bytes);
  await assert.rejects(verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { status: 302, headers: { location: '/elsewhere' } })) }), /redirected/);
  await assert.rejects(verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { status: 404 })) }), /HTTP 200/);
  await assert.rejects(verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { contentType: 'application/octet-stream' })) }), /Content-Type/);
  await assert.rejects(verify(target, digest, { fetchImpl: fakeFetch(response(bytes, { headers: { 'set-cookie': 'sid=synthetic' } })) }), /must not set cookies/);
});

test('rejects mismatched bytes and a response served from another URL', async () => {
  const bytes = Buffer.from(htmlWith());
  await assert.rejects(verify(target, 'b'.repeat(64), { fetchImpl: fakeFetch(response(bytes)) }), /SHA-256/);
  const redirected = response(bytes);
  Object.defineProperty(redirected, 'url', { value: 'https://staging.example.invalid/other/' });
  await assert.rejects(verify(target, sha256(bytes), { fetchImpl: fakeFetch(redirected) }), /differs from the requested staging path/);
});

test('rejects remote script sinks and browser persistence even if their digest is pinned', async () => {
  for (const unsafe of [
    "'use strict'; fetch('/api');",
    "'use strict'; new WebSocket('wss://example.invalid');",
    "'use strict'; localStorage.setItem('x','y');"
  ]) {
    const bytes = Buffer.from(htmlWith(unsafe));
    await assert.rejects(verify(target, sha256(bytes), { fetchImpl: fakeFetch(response(bytes)) }), /forbidden network or storage API/);
  }
});

test('rejects page navigation and embedded-document escape paths', () => {
  for (const unsafeScript of [
    "'use strict'; window.location.assign('https://example.invalid/');",
    "'use strict'; location.href = 'https://example.invalid/';",
    "'use strict'; globalThis['location'].replace('https://example.invalid/');",
    "'use strict'; window.open('https://example.invalid/');",
    "'use strict'; open('https://example.invalid/');",
    "'use strict'; history.pushState({}, '', '/other/');"
  ]) {
    assert.throws(() => assertOfflinePreviewHtml(htmlWith(unsafeScript)), /forbidden network or storage API/);
  }
  for (const unsafeMarkup of [
    '<meta http-equiv="refresh" content="0;url=https://example.invalid/">',
    '<a href="https://example.invalid/">external</a>',
    '<area href="https://example.invalid/">',
    '<iframe srcdoc="synthetic embedded document"></iframe>',
    '<base href="https://example.invalid/">'
  ]) {
    assert.throws(() => assertOfflinePreviewHtml(htmlWith().replace('</head>', unsafeMarkup + '</head>')));
  }
});

test('rejects a CSP hash mismatch, external resource and missing mobile/report controls', async () => {
  const base = htmlWith();
  const badCsp = Buffer.from(base.replace(/script-src 'sha256-[^']+'/, "script-src 'sha256-AAAA'"));
  await assert.rejects(verify(target, sha256(badCsp), { fetchImpl: fakeFetch(response(badCsp)) }), /CSP script hash/);
  for (const unsafe of [
    base.replace('</head>', '<img src="https://example.invalid/x"></head>'),
    base.replace('id="download" disabled', 'id="download"'),
    base.replace('id="free-question"', 'id="question"')
  ]) {
    const bytes = Buffer.from(unsafe);
    await assert.rejects(verify(target, sha256(bytes), { fetchImpl: fakeFetch(response(bytes)) }));
  }
});

test('rejects an oversized response and invalid expected digests', async () => {
  const large = Buffer.alloc(1024 * 1024 + 1, 65);
  await assert.rejects(verify(target, sha256(large), { fetchImpl: fakeFetch(response(large)) }), /1 MiB/);
  await assert.rejects(verify(target, '0'.repeat(64), { fetchImpl: fakeFetch(response(Buffer.from(htmlWith()))) }), /non-zero expected/);
  await assert.rejects(verify(target, 'not-a-hash', { fetchImpl: fakeFetch(response(Buffer.from(htmlWith()))) }), /non-zero expected/);
});

test('rejects a failed HTTPS request without leaking transport details', async () => {
  await assert.rejects(verify(target, 'a'.repeat(64), { fetchImpl: fakeFetch(new Error('synthetic transport detail')) }), /request failed or timed out/);
});


test('rejects IP literals and local-only staging hostnames before network access', async () => {
  const fetchImpl = async () => { throw new Error('network must not run for an IP or local-only staging host'); };
  const unsafeOrigins = [
    'https://127.0.0.1',
    'https://10.20.30.40',
    'https://192.168.1.10',
    'https://[::1]',
    'https://[fc00::1]',
    'https://localhost',
    'https://preview.localhost',
    'https://host.local',
    'https://host.internal',
    'https://router.home.arpa',
    'https://preview.test'
  ];
  for (const origin of unsafeOrigins) {
    await assert.rejects(
      verifyStagingPreviewHttp(origin + '/dadyar-preview/', 'a'.repeat(64), {
        expectedOrigin: origin,
        fetchImpl
      }),
      /public DNS hostname/
    );
  }
});


test('accepts only globally routable DNS answers and rejects reserved IPv4/IPv6 ranges', async () => {
  assert.equal(isPublicStagingAddress('8.8.8.8', 4), true);
  assert.equal(isPublicStagingAddress('2606:4700:4700::1111', 6), true);
  const blocked = [
    ['0.1.2.3', 4], ['10.0.0.1', 4], ['100.64.0.1', 4], ['127.0.0.1', 4],
    ['169.254.1.1', 4], ['172.16.0.1', 4], ['192.0.2.1', 4], ['192.168.1.1', 4],
    ['198.18.0.1', 4], ['198.51.100.1', 4], ['203.0.113.1', 4], ['224.0.0.1', 4],
    ['240.0.0.1', 4], ['::', 6], ['::1', 6], ['fc00::1', 6], ['fe80::1', 6],
    ['ff02::1', 6], ['2001:db8::1', 6], ['2001:0::1', 6], ['2002::1', 6], ['3fff::1', 6]
  ];
  for (const [address, family] of blocked) {
    assert.equal(isPublicStagingAddress(address, family), false, address);
  }
  await assert.rejects(resolvePublicStagingAddresses('staging.example.invalid', async () => [
    { address: '8.8.8.8', family: 4 },
    { address: '127.0.0.1', family: 4 }
  ]), /non-public or reserved/);
});

test('pins the HTTPS socket lookup to the exact public A/AAAA answers checked before connection', async () => {
  const html = Buffer.from(currentPreview);
  const metaCsp = currentPreview.match(/<meta\b(?=[^>]*\bhttp-equiv="Content-Security-Policy")[^>]*\bcontent="([^"]*)"/i)?.[1];
  assert.ok(metaCsp);
  const records = [
    { address: '8.8.8.8', family: 4 },
    { address: '2606:4700:4700::1111', family: 6 }
  ];
  let requested = false;
  const requestImpl = (url, requestOptions, onResponse) => {
    assert.equal(url.hostname, 'staging.example.invalid');
    assert.equal(requestOptions.agent, false);
    assert.equal(requestOptions.servername, 'staging.example.invalid');
    assert.equal(requestOptions.headers['accept-encoding'], 'identity');
    const request = new EventEmitter();
    request.setTimeout = () => request;
    request.destroy = () => {};
    request.end = () => {
      requestOptions.lookup(url.hostname, { all: true }, (error, pinned) => {
        assert.ifError(error);
        assert.deepEqual(pinned, records);
        requested = true;
        const response = new EventEmitter();
        response.statusCode = 200;
        response.headers = {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-content-type-options': 'nosniff',
          'referrer-policy': 'no-referrer',
          'x-robots-tag': 'noindex, nofollow, noarchive',
          'x-frame-options': 'DENY',
          'strict-transport-security': 'max-age=31536000; includeSubDomains',
          'cross-origin-resource-policy': 'same-origin',
          'permissions-policy': 'camera=(), microphone=(), geolocation=()',
          'content-security-policy': metaCsp + "; frame-ancestors 'none'"
        };
        response.destroy = () => {};
        onResponse(response);
        process.nextTick(() => {
          response.emit('data', html);
          response.emit('end');
        });
      });
    };
    return request;
  };
  const result = await verifyStagingPreviewHttp(target, sha256(html), {
    expectedOrigin,
    lookupImpl: async (hostname, options) => {
      assert.equal(hostname, 'staging.example.invalid');
      assert.equal(options.all, true);
      return records;
    },
    requestImpl
  });
  assert.equal(requested, true);
  assert.equal(result.status, 'STAGING_HTTP_VERIFIED_NOT_DEPLOYED');
  assert.equal(result.source_sha256, sha256(html));
  assert.equal(result.deployment_authorized, false);
  assert.equal(result.restore_proven, false);
});

test('refuses mixed public/private DNS answers before creating an HTTPS request', async () => {
  const privateAnswers = [
    ['127.0.0.1', 4], ['10.1.2.3', 4], ['100.64.0.2', 4], ['169.254.10.1', 4],
    ['172.20.0.1', 4], ['192.168.0.2', 4], ['::1', 6], ['fc00::2', 6],
    ['fe80::2', 6], ['2001:db8::2', 6]
  ];
  const bytes = Buffer.from(currentPreview);
  for (const [address, family] of privateAnswers) {
    let requestCount = 0;
    await assert.rejects(
      verifyStagingPreviewHttp(target, sha256(bytes), {
        expectedOrigin,
        lookupImpl: async () => [{ address: '8.8.8.8', family: 4 }, { address, family }],
        requestImpl: () => { requestCount += 1; throw new Error('socket must not be created'); }
      }),
      /request failed or timed out/
    );
    assert.equal(requestCount, 0, address);
  }
});

test('pinned lookup never performs a second DNS query for another hostname or family', async () => {
  const lookup = createPinnedLookup('staging.example.invalid', [
    { address: '8.8.8.8', family: 4 }
  ]);
  await assert.rejects(new Promise((resolve, reject) => {
    lookup('other.example.invalid', {}, error => error ? reject(error) : resolve());
  }), /unexpected hostname lookup/);
  await assert.rejects(new Promise((resolve, reject) => {
    lookup('staging.example.invalid', { family: 6 }, error => error ? reject(error) : resolve());
  }), /no pinned address for requested family/);
});

test('pinned HTTPS transport rejects compressed response bodies instead of hashing transformed bytes', async () => {
  const bytes = Buffer.from(currentPreview);
  const requestImpl = (url, requestOptions, onResponse) => {
    const request = new EventEmitter();
    request.setTimeout = () => request;
    request.destroy = () => {};
    request.end = () => {
      requestOptions.lookup(url.hostname, { all: true }, error => {
        assert.ifError(error);
        const response = new EventEmitter();
        response.statusCode = 200;
        response.headers = { 'content-encoding': 'gzip' };
        response.destroy = () => {};
        onResponse(response);
      });
    };
    return request;
  };
  await assert.rejects(
    verifyStagingPreviewHttp(target, sha256(bytes), {
      expectedOrigin,
      lookupImpl: async () => [{ address: '8.8.8.8', family: 4 }],
      requestImpl
    }),
    /request failed or timed out/
  );
});
