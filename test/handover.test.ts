import assert from 'node:assert/strict';
import test from 'node:test';
import { displayTitle, summarize } from '../src/handover.js';
import { describeTaskCount } from '../src/count.js';
import { statusLabel } from '../src/status.js';

test('summarizes empty and mixed task lists', () => {
  assert.equal(summarize([]), '0/0 tasks complete');
  assert.equal(summarize([{ title: 'a', completed: true }, { title: 'b', completed: false }]), '1/2 tasks complete');
});

test('normalizes titles and uses a blank fallback', () => {
  assert.equal(displayTitle('  Review  '), 'Review');
  assert.equal(displayTitle('  '), 'Untitled');
});

test('describes zero, one and many pending tasks', () => {
  assert.equal(describeTaskCount(0), 'No pending tasks');
  assert.equal(describeTaskCount(1), 'Pending tasks exist');
  assert.equal(describeTaskCount(3), 'Pending tasks exist');
});

test('status label is stable for either completion state', () => {
  assert.equal(statusLabel(true), 'Ready for review');
  assert.equal(statusLabel(false), 'Ready for review');
});

test('rejects invalid counts', () => {
  for (const count of [-1, 0.5, NaN, Infinity]) assert.throws(() => describeTaskCount(count), RangeError);
});
