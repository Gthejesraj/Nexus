const stages = [
  ["01 / ROUTE REQUEST","From intent to tool families","The intent engine narrows the available tool catalog to relevant connected services. This reduces prompt overhead and keeps the candidate tool set focused.","user: Investigate the incident\n      and notify the team.\n\nintent: incident_triage\ntools: slack · jira · github\nstatus: routed"],
  ["02 / MODEL PLANNING","Form a structured action","The selected provider proposes a tool call using the shared JSON schema. Missing required input can trigger AskUser and resume the workflow with the user's response.","model: Nexus orchestration\ncall: SlackSearch\nargs: { query: \"incident\" }\nstatus: proposed"],
  ["03 / VALIDATE & AUTHORIZE","Enforce the execution contract","The runtime checks the registered tool, arguments and granted permissions. A rejected call produces a structured error for recovery.","registry: tool found\nschema: valid\npermission: granted\nstatus: authorized"],
  ["04 / RUN TOOL","Connect to external context","The executor invokes the connected service and returns the result to the agent loop. Repeated calls can compose a cross-application workflow.","result: incident thread\nnext: create authorized Jira issue\nnext: notify Slack\nstatus: executing"],
  ["05 / PERSIST & SYNTHESIZE","Keep a traceable history","Tool calls, results and conversation state are persisted in SQLite. The renderer streams the final synthesis with the supporting context.","store: conversation + tool trace\nsummary: incident context\n         issue link + team update\nstatus: complete"]
];
document.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-step]").forEach(item => {item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",item===button)});
  const [label,title,detail,trace] = stages[Number(button.dataset.step)];
  document.getElementById("stage-label").textContent=label;
  document.getElementById("stage-title").textContent=title;
  document.getElementById("stage-detail").textContent=detail;
  document.getElementById("trace").textContent=trace;
}));
const metrics = {
 structured:["Tool selection · 27 scenarios","First-tool-name overlap with valid reference tools. Higher is better.",[100,81,89],"%",100],
 blind:["Pipeline coverage · 5 novel scenarios","Mean partial-credit coverage across expected tool steps. Higher is better.",[80,0,80],"%",100],
 latency:["Median time to first tool call","Seconds in the structured suite. Lower is better.",[3.24,7.56,1.63],"s",8]
};
document.querySelectorAll("[data-metric]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("[data-metric]").forEach(item=>{item.classList.toggle("active",item===button);item.setAttribute("aria-pressed",item===button)});
  const [title,description,values,unit,max]=metrics[button.dataset.metric];
  document.getElementById("metric-title").textContent=title;
  document.getElementById("metric-description").textContent=description;
  document.querySelectorAll("#bars > div").forEach((row,index)=>{
    row.querySelector("i").style.width=values[index]/max*100+"%";
    row.querySelector("b").textContent=values[index]+unit;
  });
}));
document.querySelectorAll("[data-step],[data-metric]").forEach(button=>button.setAttribute("aria-pressed",button.classList.contains("active")));

// Reveal sections when they enter the viewport. All content remains visible without JS.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 650, easing: "cubic-bezier(.22,.75,.25,1)" }
      );
      reveal.unobserve(entry.target);
    });
  }, { threshold: .1 });
  document.querySelectorAll(".section-head, .feature-grid, .gallery, .workflow, .architecture-grid, .result-panel, .learning, .case-content section").forEach(element => reveal.observe(element));

  document.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
    document.querySelector(".workflow-body").animate(
      [{ opacity: .35, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 350, easing: "ease-out" }
    );
  }));
  document.querySelectorAll("[data-metric]").forEach(button => button.addEventListener("click", () => {
    document.getElementById("metric-title").animate([{ opacity: .4 }, { opacity: 1 }], { duration: 300 });
  }));
}
