---
# Walkthrough copy. Each field maps to a section of the page; the diagram is drawn by src/components/diagrams/.
id: researchgraph
problem:
  - "A research assistant for scientific papers that stays fast without giving up accuracy. It should read the paper, not just the abstract: text, tables and figures, with every answer cited to the page it came from."
builtIntro: "I co-built it at Invictus Solutions, an early-stage start-up."
built:
  - "Orchestration: a LangGraph supervisor with 3 tool-calling agents (arXiv, Semantic Scholar, live PDF ingestion), each agent's tools on its own MCP server."
  - "Parsing: papers parsed with Docling into text, tables and figure crops with captions, kept separate but linked by page."
  - "Retrieval: embedded and indexed in Qdrant, then reranked with a cross-encoder."
  - "One vision-language model in two roles: the base Qwen2.5-VL-7B plans and routes as the supervisor; a copy fine-tuned with QLoRA reads the evidence page by page and writes the answer. Both served with vLLM."
  - "Fine-tuning data: sampled training mixes from a ~380K-example pool of 6 scientific QA datasets."
  - "Checks: an LLM judge scores the answers."
steps:
  - "The supervisor plans and delegates. It has no data tools of its own."
  - "Each agent calls its tools over MCP: search arXiv, search Semantic Scholar, or ingest a paper."
  - "Ingested papers are parsed with Docling, indexed in Qdrant, and the best passages are reranked by a cross-encoder."
  - "The fine-tuned reader works in two passes: first it extracts evidence per paper, then it writes the answer from that evidence only, with page citations."
  - "An LLM judge scores the answer."
afterSteps: "Retrieval first embedded page images directly. That did not hold up on dense scientific pages, so papers are parsed with Docling first."
ending:
  heading: "The live demo"
  copy: "The demo is a public rebuild of the same architecture, written from scratch on public APIs and data. No code or data from the original project is used. Serving Qwen2.5-VL-7B needs a GPU and the demo runs on free hosting, so a small hosted model stands in for both roles, and PDFs are read as text. It shows how the pipeline works, not how well the original performed. You can watch a full run live, with every tool call and retrieved passage on screen."
stack: "LangGraph, MCP, Docling, Qdrant, cross-encoder reranking, Qwen2.5-VL-7B, QLoRA, vLLM, LLM judge."
---
