export interface UniversityOption {
  shortName: string;
  fullName: string;
  city: string;
  featured?: boolean;
}

/**
 * Curated list of major Pakistani universities plus an explicit pre-university /
 * entrance-test student option for Dev Orbit waitlist quick-select and autocomplete.
 */
export const PAKISTANI_UNIVERSITIES: readonly UniversityOption[] = [
  {
    shortName: 'NUST',
    fullName: 'National University of Sciences & Technology (NUST)',
    city: 'Islamabad',
    featured: true,
  },
  {
    shortName: 'FAST-NUCES',
    fullName: 'FAST National University (NUCES)',
    city: 'Multiple Campuses',
    featured: true,
  },
  {
    shortName: 'LUMS',
    fullName: 'Lahore University of Management Sciences (LUMS)',
    city: 'Lahore',
    featured: true,
  },
  {
    shortName: 'GIKI',
    fullName: 'Ghulam Ishaq Khan Institute (GIKI)',
    city: 'Topi, Swabi',
    featured: true,
  },
  {
    shortName: 'IBA Karachi',
    fullName: 'Institute of Business Administration (IBA)',
    city: 'Karachi',
    featured: true,
  },
  {
    shortName: 'UET Lahore',
    fullName: 'University of Engineering & Technology (UET) Lahore',
    city: 'Lahore',
    featured: true,
  },
  {
    shortName: 'COMSATS',
    fullName: 'COMSATS University Islamabad (CUI)',
    city: 'Multiple Campuses',
    featured: true,
  },
  {
    shortName: 'Entrance / Pre-University',
    fullName: 'Entrance Student (FSc / A-Levels / Gap Year)',
    city: 'Pakistan',
    featured: true,
  },
  {
    shortName: 'NED University',
    fullName: 'NED University of Engineering & Technology',
    city: 'Karachi',
  },
  {
    shortName: 'ITU Lahore',
    fullName: 'Information Technology University (ITU)',
    city: 'Lahore',
  },
  {
    shortName: 'PIEAS',
    fullName: 'Pakistan Institute of Engineering & Applied Sciences (PIEAS)',
    city: 'Islamabad',
  },
  {
    shortName: 'PUCIT / PU',
    fullName: 'University of the Punjab (PU / PUCIT)',
    city: 'Lahore',
  },
  {
    shortName: 'Quaid-i-Azam University',
    fullName: 'Quaid-i-Azam University (QAU)',
    city: 'Islamabad',
  },
  {
    shortName: 'Habib University',
    fullName: 'Habib University',
    city: 'Karachi',
  },
  {
    shortName: 'Air University',
    fullName: 'Air University',
    city: 'Islamabad',
  },
  {
    shortName: 'Bahria University',
    fullName: 'Bahria University',
    city: 'Multiple Campuses',
  },
  {
    shortName: 'SZABIST',
    fullName: 'SZABIST University',
    city: 'Karachi / Islamabad',
  },
  {
    shortName: 'UCP',
    fullName: 'University of Central Punjab (UCP)',
    city: 'Lahore',
  },
  {
    shortName: 'UMT',
    fullName: 'University of Management & Technology (UMT)',
    city: 'Lahore',
  },
  {
    shortName: 'UET Taxila',
    fullName: 'University of Engineering & Technology (UET) Taxila',
    city: 'Taxila',
  },
  {
    shortName: 'Mehran UET',
    fullName: 'Mehran University of Engineering & Technology (MUET)',
    city: 'Jamshoro',
  },
  {
    shortName: 'Sukkur IBA',
    fullName: 'Sukkur IBA University',
    city: 'Sukkur',
  },
  {
    shortName: 'KUST / UET Peshawar',
    fullName: 'University of Engineering & Technology (UET) Peshawar',
    city: 'Peshawar',
  },
  {
    shortName: 'IIUI',
    fullName: 'International Islamic University Islamabad (IIUI)',
    city: 'Islamabad',
  },
] as const;

export const FEATURED_CAMPUS_OPTIONS = PAKISTANI_UNIVERSITIES.filter((u) => u.featured);
