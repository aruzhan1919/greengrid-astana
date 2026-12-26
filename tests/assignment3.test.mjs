import test from 'node:test';
import assert from 'node:assert/strict';
import { allowed, authenticate, asRole, roles } from '../src/shared/config/access.ts';
import { cities, getCity } from '../src/shared/config/cities.ts';
import { validWeights, defaults } from '../src/shared/config/weights.ts';
import { parseFilters, registryLink } from '../src/features/city-grid/model/params.ts';

test('unauthenticated, unknown and incorrect logins have no access', () => {
  assert.equal(asRole('guest'), null);
  assert.equal(authenticate('admin', 'wrong'), null);
  assert.equal(authenticate('root', 'demo123'), null);
  for (const p of ['read', 'scenarios', 'delete', 'settings']) assert.equal(allowed(null, p), false);
});

for (const role of roles) {
  test('access matrix for ' + role, () => {
    assert.equal(authenticate(role, 'demo123'), role);
    assert.equal(allowed(role, 'read'), true);
    assert.equal(allowed(role, 'scenarios'), role !== 'user');
    assert.equal(allowed(role, 'settings'), role === 'admin');
    assert.equal(allowed(role, 'delete'), role === 'admin');
  });
}

test('shareable filtered URL survives a cell detail round trip', () => {
  const city = getCity('almaty');
  const expected = { search: 'AL-2', district: 'Алмалинский', minPriority: 25,
    sortBy: 'pm10', page: 2, pageSize: 25 };
  const href = registryLink(city.id, expected, false);
  const query = new URL(href, 'http://localhost').search;
  assert.deepEqual(parseFilters(query, city.districts, 2304), expected);
  assert.ok(href.includes('city=almaty'));
  assert.equal(parseFilters(query, getCity('astana').districts, 2304).district, 'all');
});

test('invalid filters use defaults and the full grid starts at page one', () => {
  assert.deepEqual(parseFilters('?page=0&minPriority=-5&sortBy=x&district=bad', [], 2304),
    parseFilters('', [], 2304));
  const full = parseFilters('?a2=1&page=9', [], 2304);
  assert.equal(full.page, 1);
  assert.equal(full.pageSize, 2304);
});

test('city profiles have different codes and repeatable seeds', () => {
  assert.equal(new Set(cities.map(c => c.seed)).size, 3);
  assert.equal(new Set(cities.map(c => c.prefix)).size, 3);
  assert.equal(getCity('missing').id, 'astana');
});

test('weights are integer percentages and must sum to 100', () => {
  assert.equal(validWeights(defaults), true);
  assert.equal(validWeights({ ...defaults, pollution: 45 }), false);
  assert.equal(validWeights({ ...defaults, pollution: 45, greenDeficit: 20 }), true);
  assert.equal(validWeights({ ...defaults, pollution: 75, greenDeficit: -10 }), false);
});
