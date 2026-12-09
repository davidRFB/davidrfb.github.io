---
title: MANO
summary: Real-time Colombian Sign Language recognition, from webcam to a deployed web app, documented experiment by experiment.
kind: lab
order: 7
role: Personal project
period: 2024 – 2025
url: https://davidrfb.github.io/Mano/
urlLabel: Live demo
repo: https://github.com/davidRFB/Mano
stack: [MediaPipe, PyTorch, MobileNetV3, MLflow, FastAPI, Docker, Hugging Face Spaces, LLM correction]
highlights:
  - A 100%-accuracy model that failed on a live webcam, traced to a train–inference mismatch and fixed in the data.
  - Hand landmarks from MediaPipe in training, to match exactly what the model sees at inference.
  - Letters become words through a trie for instant autocomplete plus an LLM for corrections.
image: ../../assets/writing/mano/05-v2-v3-comparison.png
imageAlt: Accuracy comparison between MobileNetV2 and MobileNetV3 trained on the landmark dataset.
---

MANO recognizes the 26 letters of the Colombian Sign Language (LSC) alphabet from a webcam and turns them into words. I wrote it up as a lab notebook, including the experiments that didn’t work, because the failures taught the most.

The series, in order:

1. [Initial dataset and baseline model](/writing/mano-01-baseline/)
2. [Data leakage analysis and model diagnostics](/writing/mano-02-data-leakage/)
3. [Hyperparameter optimization](/writing/mano-03-hyperparameter-optimization/)
4. [The landmark experiment: fixing train–inference mismatch](/writing/mano-04-landmark-experiment/)
5. [From letters to words: two approaches to real-time correction](/writing/mano-05-word-correction/)
6. [From local scripts to a web application](/writing/mano-06-web-deployment/)

The demo runs on a free server that sleeps when idle, so the first prediction can take up to a minute.
