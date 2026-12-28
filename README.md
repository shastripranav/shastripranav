<picture>
  <source media="(max-width: 620px)" srcset="assets/pranav-mobile.svg">
  <img src="assets/pranav.svg" width="100%" alt="Pranav Shastri, VP of Technology at Liberate Global. Enterprise AI, data science and software delivery.">
</picture>

I lead a **40-person team at Liberate Global** through six direct reports. We support **100+ client projects a year** across enterprise AI and digital learning. I manage the technology budget, represent our engineering and product teams in client pitches, and stay involved in architecture, coding and code reviews.

**One client expanded an AI pilot I led into a multi-phase engagement.** The problem was deciding which specialists should handle requests that crossed business functions. I designed the routing logic and led the build using Microsoft Copilot Studio, LangChain and the Model Context Protocol (MCP). Combining business rules with a language model helped shorten the client’s turnaround time.

## Engineering and delivery

**Cloud strategy.** I led the move from managed model APIs to self-hosted models on AWS and Azure for selected workloads. That reduced our API spend. To judge the full cost, I also account for idle capacity, maintenance and the engineering time it takes to keep the service running.

**Applied data science.** I built regression and time-series models to forecast learner outcomes and flag dropout risk during onboarding. When choosing an alert threshold, I want to know how many people the team can contact in a week and which learners we risk missing.

**Engineering leadership.** At mthree, I led the setup of the Global Innovation & AI Center of Excellence and its cross-functional governance board. I aligned engineering standards across India, EMEA and APAC and built automated code assessment with GitHub Actions for a platform supporting **50+ concurrent programmes**.

**Platform modernisation.** I led the upgrade of PHP applications built up to 15 years earlier. We moved them to React and Node.js, fixed long-standing defects and added features.

## When is an AI pilot ready to expand?

I start with a difficult case and ask the people who handled it where the work stalled. In localisation, for example, faster drafting can move hours of work to the reviewer.

For Arabic localisation, we used one model to translate and a second to review. Software checked numbers, links and terminology. A subject expert made the final call on meaning.

<picture>
  <source media="(max-width: 620px)" srcset="assets/review-mobile.svg">
  <img src="assets/review.svg" width="100%" alt="Illustrative translation check. The source allows 10 working days. The back-translation allows 10 days. The number matches, but the missing word changes the deadline.">
</picture>

I’d measure **time to an approved translation**, including corrections, and track errors in meaning that passed the automated checks.

For a **Copilot Studio rollout**, my first step is to check whose permissions the agent uses, what it can read and what the logs retain. I’d pilot one workflow, name the person responsible for exceptions and agree which actions need human approval. The process owner and I can then compare turnaround, accuracy and escalations with the original workflow each week. If someone can retrieve a record they shouldn’t see, I’d stop the rollout until access is fixed and retested.

## Code you can inspect

- **[Monitoring AI services](https://github.com/shastripranav/service-monitoring-dashboards/blob/main/src/ai_monitor/agent_metrics.py#L35-L65)** · An assistant can return a generic reply without raising an error. My Prometheus code counts fallbacks separately so an operator can spot the difference.
- **[Ranking recommendations](https://github.com/shastripranav/adaptive-learning-engine/blob/main/backend/src/engine/hybrid.py)** · This example uses synthetic data to show how learner activity and course content each contribute to a recommendation.

<details>
<summary><strong>More on architecture, voice and 3D</strong></summary>

I’ve used Azure OpenAI and Amazon Bedrock to prototype before deciding where to host a workload. Data residency, expected demand and who will operate the service all influence that decision.

In a browser-based 3D prototype, a learner can interrupt a virtual patient and ask another question. The system selects from prepared answers so the facts of the case stay consistent as the conversation changes.

</details>

<details>
<summary><strong>Career progression</strong></summary>

I started in computer science education in 2011 and moved into consulting on data science, machine learning and blockchain projects. At mthree, I progressed from Course Lead to Senior Director of Global Products between 2021 and 2024. I joined Liberate Global as VP of Technology in 2025.

</details>

## Writing and conversations

- [The questions boards ask about AI governance](https://www.linkedin.com/posts/shastripranav_enterpriseai-digitaltransformation-datagovernance-activity-7452929255790927872-rZDW) · Identity, access and where enterprise data goes.
- [Balancing AI and Human Insight: A New Era of Learning](https://brandonhall.com/podcast/excellence-at-work-episode-313-balancing-ai-and-human-insight-a-new-era-of-learning/) · My conversation with Michael Rochelle on Brandon Hall Group’s *Excellence at Work*, episode 313.

[Connect with me on LinkedIn](https://www.linkedin.com/in/shastripranav/)
