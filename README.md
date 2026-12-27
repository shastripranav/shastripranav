<picture><source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="assets/banner-dark.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/banner-phone-dark.svg"><source media="(max-width: 600px)" srcset="assets/banner-phone-light.svg"><img src="assets/banner-light.svg" width="100%" alt="Pranav Shastri, VP of Technology. I judge an AI assistant by the questions it refuses. Drawing: in a 3D room, a student talks with a simulated patient; two posters show a Latin and an Arabic letter."></picture>

I am **VP of Technology** at Liberate Global (MPS Interactive Systems), a digital learning company. I work on AI agents, localisation, and 3D training prototypes with voice and avatars. You can reach me on [LinkedIn](https://linkedin.com/in/shastripranav).

<picture><source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="assets/work-dark.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/work-phone-dark.svg"><source media="(max-width: 600px)" srcset="assets/work-phone-light.svg"><img src="assets/work-light.svg" width="100%" alt="Copilot Studio agents: I worked on agents designed for Microsoft Teams. We started with one narrow assistant, then planned specialists behind a parent agent. 3D training: Two prototypes: a teaching hospital with simulated patients, and an evacuation walkthrough where fixed rules, not the AI, score the route. Voice and avatars: In the hospital prototype, students question simulated patients by voice. The model may only choose approved lines, because an invented symptom would teach a lie. Localisation: A course in Arabic can read smoothly and teach the wrong thing. In an internal tool I built, one model translates, another checks, rules catch slips, and an expert decides on meaning."></picture>

### How an assistant comes together

My rule: **AI suggests, fixed rules check, a person approves what cannot be undone.** The drawing shows a general pattern, not a client system.

<picture><source media="(min-width: 601px) and (prefers-color-scheme: dark)" srcset="assets/assistant-dark.svg"><source media="(prefers-color-scheme: dark)" srcset="assets/assistant-phone-dark.svg"><source media="(max-width: 600px)" srcset="assets/assistant-phone-light.svg"><img src="assets/assistant-light.svg" width="100%" alt="How an assistant comes together, in five numbered parts. 1 Channel: Teams connects directly, Slack through a bridge. 2 Router. 3 Specialists. 4 Source: answers come from it. 5 Approval: a person stands between a specialist and an action."></picture>

1. **Channel.** Teams is a built-in channel of Copilot Studio. Slack needs a bridge that you write and run.
2. **Router.** Keep it simple. When a question fits two specialists, ask the person.
3. **Specialists.** Start with one. Split when a part has another owner, access rule or release schedule.
4. **Source.** One knowledge base behind every channel. No source, no answer.
5. **Approval.** A person approves the step that cannot be undone, not the conversation.

I see AI coding agents as part of day-to-day engineering, under the same rule: a written specification, tests, a separate review and a person's approval. I am building a small tool, still private, that checks the changes these agents make.

### Tools

**AI:** Microsoft Copilot Studio, OpenAI API, LangGraph, LangChain, CrewAI, Model Context Protocol, RAG, Groq, Whisper, ElevenLabs, Deepgram<br>**Software:** Python, FastAPI, TypeScript, React, Node.js, Three.js, PostgreSQL, Docker, Azure, AWS<br>**Learning:** SCORM, xAPI

### Before this

From 2021 to 2024 I was at MThree, from Course Lead to Senior Director, Global Products and AI Center of Excellence. Before that I worked as an independent consultant, and I taught computer science from 2011 to 2019.
