import type {
  ExperienceItem,
  LiveProjectItem,
  PrivateProjectItem,
  ProjectCategory,
  ProjectItem,
} from '../data/profile';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery: string
): ProjectItem[] {
  if (category === 'live' || category === 'private') {
    return [];
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title.en,
      project.title.id,
      project.company,
      project.summary.en,
      project.summary.id,
      ...project.stack,
      ...project.integrations,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterLiveProjects(
  liveProjects: LiveProjectItem[],
  searchQuery: string
): LiveProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return liveProjects;
  }

  return liveProjects.filter((item) => {
    const haystack = [
      item.domain,
      item.note.en,
      item.note.id,
      ...item.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterPrivateProjects(
  privateProjects: PrivateProjectItem[],
  searchQuery: string
): PrivateProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return privateProjects;
  }

  return privateProjects.filter((item) => {
    const haystack = [
      item.name.en,
      item.name.id,
      item.client,
      item.scope.en,
      item.scope.id,
      ...item.stack,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getVisibleExperiences(
  experiences: ExperienceItem[],
  showAll: boolean,
  initialLimit = 5
): ExperienceItem[] {
  if (showAll) {
    return experiences;
  }
  return experiences.slice(0, Math.max(1, initialLimit));
}

export function formatWhatsAppUrl(localPhone: string, prefillText?: string): string {
  const digits = localPhone.replace(/\D/g, '');
  const international = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const base = `https://wa.me/${international}`;

  if (prefillText && prefillText.trim().length > 0) {
    return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
  }

  return base;
}

export function getCareerSummaryMetrics(
  experiences: ExperienceItem[],
  projects: ProjectItem[]
) {
  return {
    yearsSpan: '2011—Now',
    totalRoles: experiences.length,
    totalProjects: projects.length,
    baseCity: 'Jakarta, ID',
  };
}
