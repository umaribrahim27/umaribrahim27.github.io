---
# Walkthrough copy. Each field maps to a section of the page; the diagram is drawn by src/components/diagrams/.
id: imec
problem:
  - "imec measures heart and breathing without touching the person, using a 140 GHz FMCW radar pointed at the chest. The radar sees the chest move. Breathing is a big motion; each heartbeat is a much smaller one riding on top of it."
  - "imec's pipeline was classical: FFT-based signal processing that turns that motion into vital signs. I joined to bring deep learning into it, with one hard question in mind: can a model find the timing of every single heartbeat, not just an average rate?"
built:
  - "Models that learn heartbeat timing straight from the radar signal, in PyTorch. A temporal convolutional network (TCN) and Conv-TasNet, a source-separation model, both trained to mark where each beat happens."
  - "Benchmarks of CNN, attention and LSTM variants against them, under the same evaluation."
  - "Data pipelines across 3 datasets and 59 subjects, recorded on different radar hardware, so every model saw the same clean inputs and labels."
steps:
  - "The radar turns tiny chest movements into a motion signal over time."
  - "The model reads that signal and outputs where each heartbeat is."
  - "The gaps between beats give the beat-to-beat intervals."
  - "An ECG recorded at the same time is the ground truth, for training and for scoring."
result:
  value: "13.1 ± 4.8 ms"
  caption: "Beat-interval error, 0.984 sensitivity, on people the model had never seen. Measured with 5-fold subject-wise cross-validation on 30 subjects, with a TCN of only 44k parameters."
ending:
  heading: "What I learned"
  copy: "The model was not the hard part. Small data was, and so was making a model trained on one radar setup work on another. That is why the evaluation matters most here: every number above comes from subjects held out of training."
stack: "Python, PyTorch, TCN, Conv-TasNet, CNN, attention and LSTM variants, signal processing."
---
