import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isComingSoon } from '../src/earlyStart.mjs';
const start = new Date('2026-12-14T14:00:00');
const before = minutes => new Date(start - minutes * 60_000);
test('defaults and invalid values use ten minutes', () => {
    for (const value of [undefined, null, -1, 1.5, '15', true, 1441]) {
        assert.equal(isComingSoon(before(10), start, value), true);
        assert.equal(isComingSoon(before(10.01), start, value), false);
    }
});
test('supports fifteen minutes and zero without changing times', () => {
    assert.equal(isComingSoon(before(15), start, 15), true);
    assert.equal(isComingSoon(before(15.01), start, 15), false);
    assert.equal(isComingSoon(before(1), start, 0), false);
    assert.equal(isComingSoon(start, start, 15), false);
    assert.equal(start.getHours(), 14);
});
