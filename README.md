<div align="center">

# ✳ Nexus

### One workspace. Every workflow.

**A local-first desktop AI orchestrator for governed, multi-step work across connected applications.**

[![Project showcase](https://img.shields.io/badge/Explore%20Nexus-087C66?style=for-the-badge&logo=github&logoColor=white)](https://gthejesraj.github.io/Nexus/)
[![Technical case study](https://img.shields.io/badge/Engineering%20case%20study-314F47?style=for-the-badge)](https://gthejesraj.github.io/Nexus/case-study.html)

[![Electron](https://img.shields.io/badge/Electron-React%20%2B%20TypeScript-22313F)](https://www.electronjs.org/)
[![MCP](https://img.shields.io/badge/MCP-Tool%20interoperability-22313F)](https://modelcontextprotocol.io/)
[![QLoRA](https://img.shields.io/badge/QLoRA-Qwen3%2032B-22313F)](training/)
[![vLLM](https://img.shields.io/badge/vLLM-Self--hosted%20inference-22313F)](training/deploy/)

<a href="https://gthejesraj.github.io/Nexus/"><img src="docs/assets/nexus-cover.png" width="920" alt="Nexus project showcase with the actual desktop prototype"></a>

*Actual project dashboard from the desktop prototype.*

</div>

## Performance at a glance

| **27/27** | **80%** | **3.24 s** | **32B** |
| :---: | :---: | :---: | :---: |
| Structured tool-selection score | Blind-chain coverage (5 scenarios) | Median first-call latency | Fine-tuned orchestration model |

Nexus connects fragmented workplace tools through a single agentic interface. It interprets requests, selects relevant tools, executes authorized actions and synthesizes results while persisting conversation state and tool traces.

## Explore the product

| Surface | Capabilities |
| --- | --- |
| **Chat** | Streaming agent loop, clarification, file attachments, voice dictation, specialist subagents |
| **Projects** | Linked resources, AI summaries, activity feeds, project health, decisions and risks |
| **Meetings** | Calendar and recording discovery, transcription, structured action items |
| **Automations** | Cron schedules, event hooks, webhooks, dry runs, execution logs |
| **Apps & MCP** | OAuth integrations, dynamic tool registry, external MCP servers |

<table><tr><td><img src="docs/assets/project-decisions.png" alt="Project decisions" width="100%"></td><td><img src="docs/assets/project-connections.png" alt="Connected resource selection" width="100%"></td></tr><tr><td>Decision history</td><td>Connected resources</td></tr></table>

## Architecture

```mermaid
flowchart TD
  A[React desktop UI] --> B[Electron IPC]
  B --> C[Agent query loop]
  C --> D[Intent routing and context management]
  D --> E[Provider abstraction]
  E --> F[Hosted LLM or fine-tuned Qwen3 via vLLM]
  F --> G[Structured tool call]
  G --> H[Permission and schema checks]
  H --> I[Dynamic tool registry / MCP]
  I --> J[Slack / GitHub / Jira / Google]
  J --> C
  C --> K[(SQLite conversation and tool traces)]
  G --> L[AskUser clarification]
  L --> A
```

The orchestration harness filters tools, validates proposed actions and checks granted permissions. Credential encryption, filesystem boundaries and persisted tool traces support traceability. Provider abstraction enables hosted models and self-hosted inference with a consistent tool-call interface.

## Training and evaluation

The reported dataset contains **20,000 public and synthetic samples**. The pipeline generates tool trajectories, audits schemas, repairs invalid records, filters quality and partitions by scenario. The orchestration model is fine-tuned using QLoRA and served with vLLM.

| Model | Structured suite | Blind-chain coverage | Median first-call latency |
| --- | ---: | ---: | ---: |
| **Nexus fine-tuned Qwen3-32B** | **27/27 (100%)** | **80%** | **3.24 s** |
| Qwen3-32B base (thinking disabled) | 22/27 (81%) | 0% | 7.56 s |
| Llama 3.3-70B via NIM | 24/27 (89%) | 80% | 1.63 s |

The structured suite measures valid reference tool-name overlap across 27 scenarios, with zero hallucinated tool names for all three models in this suite. Blind-chain coverage is partial-credit scoring on five unseen tasks. Larger workflow completion and recovery evaluations remain future work. See the [technical case study](https://gthejesraj.github.io/Nexus/case-study.html) for scenario-level results, specialist evaluation, and methodology.

## Run locally

```bash
npm install
npm run dev
npm run lint
npm test
```

In Settings → API Keys, configure a supported provider (OpenAI, Anthropic or compatible self-hosted endpoint). Connect external services through Apps → Marketplace or add MCP servers using stdio, HTTP or SSE.

For Electron integration testing:

```bash
npm run e2e:build
npm run e2e:smoke
```

The test commands rebuild the SQLite native binding for the appropriate runtime. Application configuration lives in `~/.wos/` and encrypted credential material is persisted under Electron's user data directory.

## Source map

| Directory | Responsibility |
| --- | --- |
| [electron/main/agent](electron/main/agent) | Agent loop, context, intent routing and subagents |
| [electron/main/tools](electron/main/tools) | Tool definitions, validation and execution |
| [electron/main/providers](electron/main/providers) | Provider implementations |
| [electron/main/db](electron/main/db) | SQLite persistence |
| [src](src) | React desktop UI |
| [training](training) | Dataset engineering, fine-tuning, serving and evaluation |
| [e2e](e2e) | Playwright integration harness |

## Contributors

Developed as a four-person capstone at San José State University, Department of Applied Data Intelligence.

**Thejes Raj Gangadhar** · Jayam Shah · Yashwanth Reddy Katipally · Winston Chen

Thejes Raj Gangadhar’s primary track was ML training and evaluation, including QLoRA pipelines, HumanEval, MBPP and DialogSum benchmark evaluation, and results reporting (project report, Table I).

Report-based evaluation figures are from Tables IV and VII of the team project report. Screenshots show the original desktop prototype.

---

<div align="center">

[Project showcase](https://gthejesraj.github.io/Nexus/) · [Research case study](https://gthejesraj.github.io/Nexus/case-study.html)

</div>
