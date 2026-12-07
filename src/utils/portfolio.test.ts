import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EXPERIENCES,
  LIVE_PROJECTS,
  PRIVATE_PROJECTS,
  PROFILE_CONTACT,
  PROJECTS,
} from '../data/profile';
import {
  filterLiveProjects,
  filterPrivateProjects,
  filterProjects,
  formatWhatsAppUrl,
  getCareerSummaryMetrics,
  getVisibleExperiences,
} from './portfolio';

test('filterProjects returns all projects when category is all and query is empty', () => {
  const result = filterProjects(PROJECTS, 'all', '');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects filters accurately by category', () => {
  const backendProjects = filterProjects(PROJECTS, 'backend-api', '');
  assert.equal(backendProjects.length, 2);
  assert.ok(backendProjects.every((item) => item.category === 'backend-api'));

  const gisProjects = filterProjects(PROJECTS, 'gis-data', '');
  assert.equal(gisProjects.length, 3);
  assert.ok(gisProjects.every((item) => item.category === 'gis-data'));

  assert.equal(filterProjects(PROJECTS, 'live', '').length, 0);
  assert.equal(filterProjects(PROJECTS, 'private', '').length, 0);
});

test('filterLiveProjects filters 8 live deployments by domain and stack', () => {
  assert.equal(filterLiveProjects(LIVE_PROJECTS, '').length, 8);

  const shopify = filterLiveProjects(LIVE_PROJECTS, 'shopify');
  assert.equal(shopify.length, 1);
  assert.equal(shopify[0].domain, 'sunarloji.com');

  const nuxt = filterLiveProjects(LIVE_PROJECTS, 'nuxt.js');
  assert.equal(nuxt.length, 1);
  assert.equal(nuxt[0].domain, 'bksdasumsel.ksdae.kehutanan.go.id');

  const react = filterLiveProjects(LIVE_PROJECTS, 'react.js');
  assert.equal(react.length, 3);
});

test('filterPrivateProjects filters 7 private systems by client, name, and stack', () => {
  assert.equal(filterPrivateProjects(PRIVATE_PROJECTS, '').length, 7);

  const jaklingko = filterPrivateProjects(PRIVATE_PROJECTS, 'jaklingko');
  assert.equal(jaklingko.length, 1);
  assert.equal(jaklingko[0].client, 'JakLingko');

  const vb6 = filterPrivateProjects(PRIVATE_PROJECTS, 'vb6');
  assert.equal(vb6.length, 1);
  assert.equal(vb6[0].client, 'Universitas Negeri Semarang');

  const amdalnet = filterPrivateProjects(PRIVATE_PROJECTS, 'amdalnet');
  assert.equal(amdalnet.length, 1);
  assert.equal(amdalnet[0].client, 'Kementerian Lingkungan Hidup');
});

test('filterProjects matches stack and company search terms case-insensitively', () => {
  const qdrantResult = filterProjects(PROJECTS, 'all', 'QDRANT');
  assert.equal(qdrantResult.length, 1);
  assert.equal(qdrantResult[0].company, 'Stylo');

  const nestResult = filterProjects(PROJECTS, 'backend-api', 'nestjs');
  assert.equal(nestResult.length, 2);

  const eudrResult = filterProjects(PROJECTS, 'gis-data', 'eudr');
  assert.equal(eudrResult.length, 1);
  assert.equal(eudrResult[0].company, 'Koltiva');

  const wmsResult = filterProjects(PROJECTS, 'fullstack-ai', 'darkstore');
  assert.equal(wmsResult.length, 1);
  assert.equal(wmsResult[0].company, 'Stylo');
});

test('getVisibleExperiences slices recent roles by default and shows all when expanded', () => {
  const collapsed = getVisibleExperiences(EXPERIENCES, false, 5);
  assert.equal(collapsed.length, 5);
  assert.equal(collapsed[0].company, 'Stylo');

  const expanded = getVisibleExperiences(EXPERIENCES, true, 5);
  assert.equal(expanded.length, EXPERIENCES.length);
  assert.equal(expanded[expanded.length - 1].company, 'CV Tunas Konsultan');
});

test('formatWhatsAppUrl normalizes local Indonesian phone numbers into wa.me links', () => {
  assert.equal(
    formatWhatsAppUrl(PROFILE_CONTACT.phone),
    'https://wa.me/628975780504'
  );
  assert.equal(
    formatWhatsAppUrl('08975780504', 'Hello Denny'),
    'https://wa.me/628975780504?text=Hello%20Denny'
  );
});

test('getCareerSummaryMetrics returns expected counts', () => {
  const metrics = getCareerSummaryMetrics(EXPERIENCES, PROJECTS);
  assert.equal(metrics.totalRoles, 9);
  assert.equal(metrics.totalProjects, 7);
});
