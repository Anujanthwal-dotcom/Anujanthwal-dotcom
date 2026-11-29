#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DATA_PATH = path.join(ROOT_DIR, 'data', 'horizonjs.json');
const README_PATH = path.join(ROOT_DIR, 'README.md');

const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const VALID_STATUSES = new Set(['released', 'beta', 'alpha', 'wip', 'planned']);

const STATUS_BADGE_COLORS = {
  released: '10b981',
  beta: '0ea5e9',
  alpha: 'f59e0b',
  wip: '6366f1',
  planned: '64748b',
};

/**
 * Escapes characters that would break Markdown table formatting.
 */
function escapeCell(value) {
  return String(value).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

/**
 * Validates the parsed horizonjs.json registry and throws on schema errors.
 */
export function validateRegistry(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Registry must be a JSON object.');
  }
  if (!Array.isArray(data.projects) || data.projects.length === 0) {
    throw new Error('"projects" must be a non-empty array.');
  }

  const seenNames = new Set();
  const seenRepos = new Set();

  for (const [index, project] of data.projects.entries()) {
    const label = project?.name || `projects[${index}]`;
    for (const field of ['name', 'repo', 'inspiredBy', 'engine', 'summary']) {
      if (typeof project?.[field] !== 'string' || project[field].trim() === '') {
        throw new Error(`Project "${label}" is missing required string field "${field}".`);
      }
    }

    if (!REPO_PATTERN.test(project.repo)) {
      throw new Error(
        `Project "${label}" has invalid "repo" ("${project.repo}"). Expected "owner/repo".`
      );
    }

    if (project.npm !== undefined && project.npm !== null) {
      if (typeof project.npm !== 'string' || project.npm.trim() === '') {
        throw new Error(`Project "${label}" has an invalid "npm" field.`);
      }
    }

    if (project.status !== undefined && !VALID_STATUSES.has(project.status)) {
      throw new Error(
        `Project "${label}" has invalid "status" ("${project.status}"). Allowed: ${[...VALID_STATUSES].join(', ')}.`
      );
    }

    const nameKey = project.name.toLowerCase();
    const repoKey = project.repo.toLowerCase();
    if (seenNames.has(nameKey)) {
      throw new Error(`Duplicate project name "${project.name}".`);
    }
    if (seenRepos.has(repoKey)) {
      throw new Error(`Duplicate repository "${project.repo}".`);
    }

    seenNames.add(nameKey);
    seenRepos.add(repoKey);
  }
}

/**
 * Builds the badges cell for a single HorizonJS project row.
 */
function renderProjectBadges(project) {
  const repoUrl = `https://github.com/${project.repo}`;
  const starsImg = `https://img.shields.io/github/stars/${project.repo}?style=flat-square&logo=github&label=stars&color=1e293b`;
  const badges = [`[![GitHub Stars](${starsImg})](${repoUrl})`];

  if (project.npm) {
    const npmUrl = `https://www.npmjs.com/package/${encodeURIComponent(project.npm)}`;
    const npmImg = `https://img.shields.io/npm/v/${encodeURIComponent(project.npm)}?style=flat-square&logo=npm&color=cb3837`;
    badges.push(`[![npm](${npmImg})](${npmUrl})`);
  } else if (project.status) {
    const color = STATUS_BADGE_COLORS[project.status] ?? '64748b';
    const statusImg = `https://img.shields.io/badge/status-${encodeURIComponent(project.status)}-${color}?style=flat-square`;
    badges.push(`[![Status](${statusImg})](${repoUrl})`);
  }

  return badges.join('<br/>');
}

/**
 * Renders the HorizonJS project showcase table in Markdown.
 */
export function renderProjectsSection(projects) {
  const header = [
    '| Package | Origin | Native Core | Links & Status | Overview |',
    '| :--- | :--- | :--- | :--- | :--- |',
  ];

  const rows = projects.map((project) => {
    const repoUrl = `https://github.com/${project.repo}`;
    const title = project.category
      ? `[**${escapeCell(project.name)}**](${repoUrl})<br/><sub>${escapeCell(project.category)}</sub>`
      : `[**${escapeCell(project.name)}**](${repoUrl})`;

    return [
      title,
      escapeCell(project.inspiredBy),
      `\`${escapeCell(project.engine)}\``,
      renderProjectBadges(project),
      escapeCell(project.summary),
    ]
      .join(' | ')
      .replace(/^/, '| ')
      .concat(' |');
  });

  return [...header, ...rows].join('\n');
}

/**
 * Replaces the content between matching HTML comment markers.
 */
function replaceMarkerBlock(content, markerName, replacement, { inline = false } = {}) {
  const startTag = `<!-- HORIZONJS:${markerName}:START -->`;
  const endTag = `<!-- HORIZONJS:${markerName}:END -->`;
  const startIdx = content.indexOf(startTag);
  const endIdx = content.indexOf(endTag);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing or malformed marker pair: ${startTag} ... ${endTag}`);
  }

  const before = content.slice(0, startIdx + startTag.length);
  const after = content.slice(endIdx);
  const body = inline ? replacement : `\n${replacement}\n`;

  return `${before}${body}${after}`;
}

/**
 * Generates the updated README content from a registry object and template string.
 */
export function buildReadme(templateContent, registry) {
  validateRegistry(registry);

  let updated = replaceMarkerBlock(
    templateContent,
    'COUNT',
    String(registry.projects.length),
    { inline: true }
  );
  updated = replaceMarkerBlock(
    updated,
    'PROJECTS',
    renderProjectsSection(registry.projects)
  );

  return updated;
}

function main() {
  const checkOnly = process.argv.includes('--check');
  const registry = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const currentReadme = fs.readFileSync(README_PATH, 'utf8');
  const nextReadme = buildReadme(currentReadme, registry);

  if (checkOnly) {
    if (currentReadme !== nextReadme) {
      console.error('README.md is out of sync with data/horizonjs.json. Run: node scripts/generate-readme.mjs');
      process.exit(1);
    }
    console.log(`README.md is in sync (${registry.projects.length} HorizonJS packages).`);
    return;
  }

  if (currentReadme === nextReadme) {
    console.log(`README.md already up to date (${registry.projects.length} HorizonJS packages).`);
    return;
  }

  fs.writeFileSync(README_PATH, nextReadme, 'utf8');
  console.log(`Updated README.md with ${registry.projects.length} HorizonJS packages.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}
