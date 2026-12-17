import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeWaitlistSummary,
  filterWaitlistRecords,
  formatEmailsForCopy,
  isEntranceTrack,
  sanitizeCsvCell,
  serializeWaitlistToCsv,
  serializeWaitlistToJson,
  type WaitlistRecord,
} from './waitlistExport';

const SAMPLE_RECORDS: WaitlistRecord[] = [
  {
    id: 'h1',
    name: 'Areeba Khan',
    email: 'areeba@student.nust.edu.pk',
    university: 'National University of Sciences & Technology (NUST)',
    curiosity: 'AI agents & workflows, Weekend builds',
    emailHash: 'h1',
    createdAtIso: '2026-12-10T10:30:00.000Z',
    createdAtMs: 1796898600000,
  },
  {
    id: 'h2',
    name: 'Bilal Ahmed',
    email: 'bilal.ahmed@gmail.com',
    university: 'Entrance Student (FSc / A-Levels / Gap Year)',
    curiosity: 'Building my first app',
    emailHash: 'h2',
    createdAtIso: '2026-12-10T09:15:00.000Z',
    createdAtMs: 1796894100000,
  },
  {
    id: 'h3',
    name: 'Zainab Tariq',
    email: 'zainab@lums.edu.pk',
    university: 'Lahore University of Management Sciences (LUMS)',
    curiosity: '',
    emailHash: 'h3',
    createdAtIso: '2026-12-09T18:00:00.000Z',
    createdAtMs: 1796839200000,
  },
];

test('isEntranceTrack identifies pre-university and entrance-test strings accurately', () => {
  assert.equal(isEntranceTrack('Entrance Student (FSc / A-Levels / Gap Year)'), true);
  assert.equal(isEntranceTrack('Preparing for NET / ECAT'), true);
  assert.equal(isEntranceTrack('National University of Sciences & Technology (NUST)'), false);
});

test('filterWaitlistRecords supports case-insensitive search and campus/entrance filters', () => {
  assert.equal(
    filterWaitlistRecords(SAMPLE_RECORDS, { search: 'nust', campusFilter: 'all' }).length,
    1
  );
  assert.equal(
    filterWaitlistRecords(SAMPLE_RECORDS, { search: 'first app', campusFilter: 'all' })[0].name,
    'Bilal Ahmed'
  );
  assert.equal(
    filterWaitlistRecords(SAMPLE_RECORDS, { search: '', campusFilter: 'entrance' }).length,
    1
  );
  assert.equal(
    filterWaitlistRecords(SAMPLE_RECORDS, {
      search: '',
      campusFilter: 'Lahore University of Management Sciences (LUMS)',
    })[0].email,
    'zainab@lums.edu.pk'
  );
});

test('computeWaitlistSummary counts totals, unique campuses, entrance students, and curiosity notes', () => {
  const summary = computeWaitlistSummary(SAMPLE_RECORDS);
  assert.equal(summary.total, 3);
  assert.equal(summary.uniqueCampuses, 3);
  assert.equal(summary.entranceCount, 1);
  assert.equal(summary.withCuriosityCount, 2);
  assert.equal(summary.topCampuses.length, 3);
});

test('sanitizeCsvCell neutralizes spreadsheet formula injection and escapes quotes/commas', () => {
  assert.equal(sanitizeCsvCell('=CMD("calc")'), '"\'=CMD(""calc"")"');
  assert.equal(sanitizeCsvCell('+1234'), "'+1234");
  assert.equal(sanitizeCsvCell('-SUM(A1:A2)'), "'-SUM(A1:A2)");
  assert.equal(sanitizeCsvCell('@HYPERLINK'), "'@HYPERLINK");
  assert.equal(sanitizeCsvCell('AI agents, Weekend builds'), '"AI agents, Weekend builds"');
  assert.equal(sanitizeCsvCell('Simple Value'), 'Simple Value');
});

test('serializeWaitlistToCsv produces UTF-8 BOM RFC 4180 CSV with clean headers and rows', () => {
  const csv = serializeWaitlistToCsv(SAMPLE_RECORDS);
  assert.equal(csv.startsWith('\uFEFFName,Email,University / Track,Curiosity Note,Signed Up (UTC)'), true);
  const lines = csv.split('\r\n');
  assert.equal(lines.length, 4);
  assert.match(lines[1], /^Areeba Khan,areeba@student\.nust\.edu\.pk,/);
  assert.match(lines[1], /"AI agents & workflows, Weekend builds"/);
});

test('serializeWaitlistToJson outputs clean JSON without internal hashes', () => {
  const parsed = JSON.parse(serializeWaitlistToJson(SAMPLE_RECORDS));
  assert.equal(parsed.length, 3);
  assert.equal(parsed[0].email, 'areeba@student.nust.edu.pk');
  assert.equal('emailHash' in parsed[0], false);
});

test('formatEmailsForCopy deduplicates and joins emails cleanly', () => {
  const duplicateList = [...SAMPLE_RECORDS, SAMPLE_RECORDS[0]];
  assert.equal(
    formatEmailsForCopy(duplicateList),
    'areeba@student.nust.edu.pk, bilal.ahmed@gmail.com, zainab@lums.edu.pk'
  );
});
