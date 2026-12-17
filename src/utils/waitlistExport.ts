export interface WaitlistRecord {
  id: string;
  name: string;
  email: string;
  university: string;
  curiosity: string;
  emailHash: string;
  createdAtIso: string;
  createdAtMs: number;
}

export interface WaitlistFilterOptions {
  search: string;
  campusFilter: string;
}

export interface CampusCount {
  campus: string;
  count: number;
}

export interface WaitlistSummary {
  total: number;
  uniqueCampuses: number;
  entranceCount: number;
  withCuriosityCount: number;
  topCampuses: CampusCount[];
}

const ENTRANCE_PATTERN = /entrance|pre-uni|pre-university|fsc|a-level|a-levels|gap year|ecat|mdcat|net\b/i;

export function isEntranceTrack(university: string): boolean {
  return ENTRANCE_PATTERN.test(university);
}

export function filterWaitlistRecords(
  records: readonly WaitlistRecord[],
  options: WaitlistFilterOptions
): WaitlistRecord[] {
  const query = options.search.trim().toLowerCase();
  const campus = options.campusFilter;

  return records.filter((record) => {
    if (campus === 'entrance') {
      if (!isEntranceTrack(record.university)) return false;
    } else if (campus && campus !== 'all') {
      if (record.university !== campus) return false;
    }

    if (!query) return true;

    return (
      record.name.toLowerCase().includes(query) ||
      record.email.toLowerCase().includes(query) ||
      record.university.toLowerCase().includes(query) ||
      record.curiosity.toLowerCase().includes(query)
    );
  });
}

export function computeWaitlistSummary(records: readonly WaitlistRecord[]): WaitlistSummary {
  const campusMap = new Map<string, number>();
  let entranceCount = 0;
  let withCuriosityCount = 0;

  for (const record of records) {
    const campusKey = record.university.trim() || 'Unspecified';
    campusMap.set(campusKey, (campusMap.get(campusKey) ?? 0) + 1);

    if (isEntranceTrack(campusKey)) {
      entranceCount += 1;
    }
    if (record.curiosity.trim().length > 0) {
      withCuriosityCount += 1;
    }
  }

  const topCampuses: CampusCount[] = Array.from(campusMap.entries())
    .map(([campus, count]) => ({ campus, count }))
    .sort((a, b) => b.count - a.count || a.campus.localeCompare(b.campus));

  return {
    total: records.length,
    uniqueCampuses: campusMap.size,
    entranceCount,
    withCuriosityCount,
    topCampuses,
  };
}

/**
 * Escapes a single CSV field per RFC 4180 and neutralizes spreadsheet formula injection
 * (cells starting with =, +, -, @, tab, or carriage return) by prefixing an apostrophe.
 */
export function sanitizeCsvCell(rawValue: string): string {
  const normalized = rawValue.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const formulaSafe = /^[=+\-@\t\r]/.test(normalized) ? `'${normalized}` : normalized;

  if (/[",\n]/.test(formulaSafe)) {
    return `"${formulaSafe.replace(/"/g, '""')}"`;
  }
  return formulaSafe;
}

export function serializeWaitlistToCsv(records: readonly WaitlistRecord[]): string {
  const headers = ['Name', 'Email', 'University / Track', 'Curiosity Note', 'Signed Up (UTC)'];
  const rows = records.map((record) =>
    [
      sanitizeCsvCell(record.name),
      sanitizeCsvCell(record.email),
      sanitizeCsvCell(record.university),
      sanitizeCsvCell(record.curiosity),
      sanitizeCsvCell(record.createdAtIso),
    ].join(',')
  );

  // Prefix UTF-8 BOM so Excel opens international characters cleanly
  return `\uFEFF${[headers.join(','), ...rows].join('\r\n')}`;
}

export function serializeWaitlistToJson(records: readonly WaitlistRecord[]): string {
  const cleanRecords = records.map((record) => ({
    name: record.name,
    email: record.email,
    university: record.university,
    curiosity: record.curiosity,
    signedUpAt: record.createdAtIso,
  }));
  return JSON.stringify(cleanRecords, null, 2);
}

export function formatEmailsForCopy(records: readonly WaitlistRecord[]): string {
  const uniqueEmails = Array.from(new Set(records.map((r) => r.email.trim()).filter(Boolean)));
  return uniqueEmails.join(', ');
}

export function formatSignupTimestamp(iso: string): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
