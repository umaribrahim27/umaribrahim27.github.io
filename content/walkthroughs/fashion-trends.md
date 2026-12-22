---
# Walkthrough copy. Each field maps to a section of the page; the diagrams are drawn by src/components/diagrams/.
id: fashion-trends
problem:
  - "Managers wanted to ask questions about weaving, knitting and dyeing production data in plain language."
built:
  - "An operations copilot: a single-agent assistant using GPT-4 function calling over a guarded, read-only tool layer."
  - "Deterministic maths: every calculation runs in Python. The model chooses what to compute; it never does the arithmetic itself."
  - "Workforce-cost forecasting: monthly and annual personnel-cost projections for HR and finance, built from employee, social-security and expense history."
  - "Serving: FastAPI behind a Streamlit dashboard."
steps:
  - "A manager asks a question in plain language."
  - "GPT-4 picks the right tool through function calling."
  - "The tool runs a read-only query. Nothing can write to the data."
  - "Python does the maths on the result."
  - "GPT-4 turns the computed numbers into the answer."
ending:
  heading: "Why it was built this way"
  copy: "Language models are good at understanding a question and bad at reliable arithmetic. So the model only decides which tool to call, the tools can only read, and the numbers come from Python."
stack: "GPT-4 function calling, Python, FastAPI, Streamlit, forecasting."
---
