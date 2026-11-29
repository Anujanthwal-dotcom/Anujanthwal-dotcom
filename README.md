<div align="center">

<a href="https://github.com/Anujanthwal-dotcom">
  <img src="./assets/horizonjs-banner.svg" alt="HorizonJS — Beyond the conventional JS limits" width="100%" />
</a>

<br /><br />

<strong>Hey, I'm Anuj Anthwal (<a href="https://github.com/Anujanthwal-dotcom">@Anujanthwal-dotcom</a>).</strong><br />
Building <strong>HorizonJS</strong> — bringing the Python AI/ML ecosystem and high-performance native libraries into TypeScript &amp; Node.js.

<br />

<a href="https://github.com/Anujanthwal-dotcom?tab=repositories">
  <img src="https://img.shields.io/badge/GitHub-Anujanthwal--dotcom-0f172a?style=flat-square&logo=github&logoColor=white" alt="GitHub" />
</a>
<img src="https://img.shields.io/badge/Series-HorizonJS-0ea5e9?style=flat-square" alt="HorizonJS Series" />
<img src="https://img.shields.io/badge/Focus-TS%20%2F%20Rust%20%2F%20N--API-f59e0b?style=flat-square" alt="Focus" />

</div>

---

## HorizonJS — Beyond the Conventional JS Limits

> **The Mission:** Python shouldn't have a monopoly on high-performance AI/ML and systems tooling. **HorizonJS** is an ongoing series of TypeScript & Node.js packages backed by native **C++ / Rust / N-API** bindings — pairing Python-grade developer ergonomics with zero-compromise native speed and full type safety.

**Published & Active Packages:** <!-- HORIZONJS:COUNT:START -->2<!-- HORIZONJS:COUNT:END -->

<!-- HORIZONJS:PROJECTS:START -->
| Package | Origin | Native Core | Links & Status | Overview |
| :--- | :--- | :--- | :--- | :--- |
| [**Bateleur**](https://github.com/Anujanthwal-dotcom/Bateleur)<br/><sub>Deep Learning</sub> | PyTorch | `LibTorch 2.5.1 (N-API)` | [![GitHub Stars](https://img.shields.io/github/stars/Anujanthwal-dotcom/Bateleur?style=flat-square&logo=github&label=stars&color=1e293b)](https://github.com/Anujanthwal-dotcom/Bateleur)<br/>[![npm](https://img.shields.io/npm/v/bateleur?style=flat-square&logo=npm&color=cb3837)](https://www.npmjs.com/package/bateleur) | PyTorch alternative for Node.js & TypeScript with tensors, autograd, nn modules, optimizers, and TorchScript. |
| [**Tayra**](https://github.com/Anujanthwal-dotcom/Tayra)<br/><sub>Computer Vision</sub> | OpenCV (cv2) | `OpenCV 4.10.0 Static (N-API v8)` | [![GitHub Stars](https://img.shields.io/github/stars/Anujanthwal-dotcom/Tayra?style=flat-square&logo=github&label=stars&color=1e293b)](https://github.com/Anujanthwal-dotcom/Tayra)<br/>[![Status](https://img.shields.io/badge/status-alpha-f59e0b?style=flat-square)](https://github.com/Anujanthwal-dotcom/Tayra) | Self-contained OpenCV 4.10.0 bindings for Node.js & TypeScript with headless server support and async pipelines. |
<!-- HORIZONJS:PROJECTS:END -->

<details>
<summary><strong>How to add a new HorizonJS package to this list</strong></summary>

1. Open [`data/horizonjs.json`](./data/horizonjs.json) and append a new entry under `"projects"`:

```json
{
  "name": "PackageName",
  "repo": "Anujanthwal-dotcom/PackageName",
  "npm": "package-name",
  "category": "Domain (e.g., Scientific Computing)",
  "inspiredBy": "Python Library",
  "engine": "Underlying C++/Rust Core (N-API)",
  "status": "alpha",
  "summary": "One-line summary of what the package brings to TS/JS."
}
```

2. Run `node scripts/generate-readme.mjs` locally — or simply push to `main` (even via the GitHub web editor) and the [README sync workflow](./.github/workflows/update-readme.yml) will regenerate this table automatically. *(Omit `"npm"` if the package isn't published to npm yet.)*

</details>

---

## About Me

- **Systems & Runtime Builder:** JavaScript/TypeScript & Rust enthusiast focused on backend engineering, native Node.js addons (`N-API`), and high-performance runtimes.
- **Experience & Open Source:** Ex-SDE Intern and **SSOC'25** contributor, consistently shipping full-stack systems and native tooling.
- **Current Exploration:** Bridging C++ (`LibTorch`, `OpenCV`) and Rust cores directly into ergonomic, memory-safe TypeScript packages.

---

## Core Stack & Native Tooling

<table>
  <tr>
    <td width="165"><strong>Languages</strong></td>
    <td>
      <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
      <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" alt="JavaScript" />
      <img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white" alt="Rust" />
      <img src="https://img.shields.io/badge/C%2B%2B-00599C?style=flat-square&logo=cplusplus&logoColor=white" alt="C++" />
      <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python" />
    </td>
  </tr>
  <tr>
    <td><strong>Native &amp; AI/ML</strong></td>
    <td>
      <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
      <img src="https://img.shields.io/badge/N--API-06B6D4?style=flat-square" alt="N-API" />
      <img src="https://img.shields.io/badge/LibTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white" alt="LibTorch" />
      <img src="https://img.shields.io/badge/OpenCV-5C3EE8?style=flat-square&logo=opencv&logoColor=white" alt="OpenCV" />
      <img src="https://img.shields.io/badge/CMake-064F8C?style=flat-square&logo=cmake&logoColor=white" alt="CMake" />
    </td>
  </tr>
  <tr>
    <td><strong>Tooling &amp; Workflow</strong></td>
    <td>
      <img src="https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white" alt="pnpm" />
      <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white" alt="GitHub Actions" />
      <img src="https://img.shields.io/badge/Linux-0F172A?style=flat-square&logo=linux&logoColor=white" alt="Linux" />
    </td>
  </tr>
</table>

---

## GitHub Snapshot

<div align="center">
  <a href="https://github.com/Anujanthwal-dotcom">
    <img height="165" src="https://github-readme-stats.vercel.app/api?username=Anujanthwal-dotcom&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0b1120&title_color=38bdf8&icon_color=f59e0b&text_color=cbd5e1" alt="Anujanthwal-dotcom GitHub Stats" />
  </a>
  <a href="https://github.com/Anujanthwal-dotcom">
    <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Anujanthwal-dotcom&layout=compact&theme=tokyonight&hide_border=true&bg_color=0b1120&title_color=38bdf8&text_color=cbd5e1" alt="Top Languages" />
  </a>
</div>
