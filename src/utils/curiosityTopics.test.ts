import test from 'node:test';
import assert from 'node:assert/strict';
import { hasCuriosityTopic, toggleCuriosityTopic } from './curiosityTopics';

test('toggleCuriosityTopic adds a starter to an empty note', () => {
  const result = toggleCuriosityTopic('', 'AI agents & workflows');
  assert.equal(result, 'AI agents & workflows');
  assert.equal(hasCuriosityTopic(result, 'AI agents & workflows'), true);
});

test('toggleCuriosityTopic appends a second starter with comma separation', () => {
  const result = toggleCuriosityTopic('AI agents & workflows', 'Weekend builds');
  assert.equal(result, 'AI agents & workflows, Weekend builds');
});

test('toggleCuriosityTopic removes an existing starter cleanly while preserving custom text', () => {
  const initial = 'AI agents & workflows, Campus study assistant, Weekend builds';
  const afterRemoveMiddle = toggleCuriosityTopic(initial, 'AI agents & workflows');
  assert.equal(afterRemoveMiddle, 'Campus study assistant, Weekend builds');

  const afterRemoveEnd = toggleCuriosityTopic(afterRemoveMiddle, 'Weekend builds');
  assert.equal(afterRemoveEnd, 'Campus study assistant');
});

test('toggleCuriosityTopic respects maxLength boundary', () => {
  const longText = 'a'.repeat(495);
  const result = toggleCuriosityTopic(longText, 'AI agents & workflows', 500);
  assert.equal(result, longText);
});
