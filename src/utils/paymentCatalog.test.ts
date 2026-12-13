import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveCheckoutSpec, resolveSafeOrigin } from './paymentCatalog';

test('resolveCheckoutSpec enforces authoritative server-side membership prices', () => {
  const res = resolveCheckoutSpec({ kind: 'membership', planId: 'family' });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.spec.unitAmountCents, 8000);
    assert.equal(res.spec.mode, 'subscription');
    assert.equal(res.spec.interval, 'year');
  }

  const lifetime = resolveCheckoutSpec({ kind: 'membership', planId: 'lifetime-family' });
  assert.equal(lifetime.ok, true);
  if (lifetime.ok) {
    assert.equal(lifetime.spec.unitAmountCents, 30000);
    assert.equal(lifetime.spec.mode, 'payment');
  }

  const invalid = resolveCheckoutSpec({ kind: 'membership', planId: 'hacked-free' });
  assert.equal(invalid.ok, false);
});

test('resolveCheckoutSpec validates donation bounds and computes cents safely', () => {
  const ok = resolveCheckoutSpec({ kind: 'donation', amountAud: 50, fund: 'Youth Dhime' });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.spec.unitAmountCents, 5000);
  }

  assert.equal(resolveCheckoutSpec({ kind: 'donation', amountAud: 1 }).ok, false);
  assert.equal(resolveCheckoutSpec({ kind: 'donation', amountAud: 25000 }).ok, false);
});

test('resolveCheckoutSpec computes member vs general class pricing accurately', () => {
  const memberDhime = resolveCheckoutSpec({ kind: 'class', classId: 'cls-dhime', isMember: true });
  assert.equal(memberDhime.ok, true);
  if (memberDhime.ok) {
    assert.equal(memberDhime.spec.unitAmountCents, 2000);
  }

  const freeNepalBhasa = resolveCheckoutSpec({
    kind: 'class',
    classId: 'cls-nepal-bhasa',
    isMember: true,
  });
  assert.equal(freeNepalBhasa.ok, false);
});

test('resolveSafeOrigin prefers valid APP_URL and rejects malformed host headers', () => {
  assert.equal(
    resolveSafeOrigin('https://newa-qld.run.app/callback', 'evil.com', 'http'),
    'https://newa-qld.run.app'
  );
  assert.equal(
    resolveSafeOrigin('MY_APP_URL', 'localhost:3000', 'http'),
    'http://localhost:3000'
  );
  assert.equal(
    resolveSafeOrigin(undefined, 'bad host/../../', 'https'),
    'http://localhost:3000'
  );
});
