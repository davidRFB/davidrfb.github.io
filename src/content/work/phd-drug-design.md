---
title: AI for structural drug design
summary: A PhD at the Italian Institute of Technology, combining deep learning on the whole Protein Data Bank with microsecond-scale simulation.
kind: research
order: 6
role: PhD researcher, IIT Genoa · University of Bologna
period: 2020 – 2024
stack: [Python, PyTorch, 3D-CNN, MLflow, PyMOL plugin, Amber, OpenMM, HPC / SLURM]
highlights:
  - ETL over the entire Protein Data Bank, about 215,000 entries, from raw coordinates to voxelized training data.
  - A 3D-CNN that suggests chemical fragments for a binding pocket, with 70% top-1 and above 80% top-5 accuracy.
  - Shipped as a PyMOL plugin so chemists could run the model inside the tool they already used.
image: ../../assets/research/polymerase.png
imageAlt: Two views of a DNA polymerase active site with an incoming nucleotide, rendered from molecular dynamics.
---

## The thesis

*End-to-end molecular modeling of polymerase enzymes and AI-driven drug design*, in the Molecular Modeling and Drug Discovery lab of Marco De Vivo at IIT Genoa, for a PhD in Data Science and Computation at the University of Bologna. Part of the work was a collaboration with Massimiliano Pontil’s lab at IIT.

## Deep learning for fragment-based drug design

**Data.** I built the pipeline that turns the whole Protein Data Bank (about 215,000 entries) into training data. It clusters by sequence identity to remove redundancy, filters by solvent-accessible surface area so ligands are actually exposed, standardizes atom types, and fixes structural errors.

**Model.** The cleaned structures become voxelized grids of protein–ligand interfaces. A 3D convolutional network in PyTorch predicts which chemical fragment types bind each sub-pocket, reaching 70% top-1 and more than 80% top-5 accuracy on the test set. Experiments, versions and runs were tracked in MLflow.

**Delivery.** The model was only useful if chemists used it, and chemists live in PyMOL. So I shipped it as a PyMOL plugin: select a region of the protein, run inference in real time, and see the suggested fragments in place. That “pocket scanning” workflow was the first time I did forward deployed work, before I had a name for it.

## Simulation at scale

To understand how high-fidelity polymerases select the right nucleotide, I ran more than 6 microseconds of GPU-accelerated molecular dynamics (Amber, `pmemd.cuda`) on HPC clusters under SLURM, plus alchemical free-energy perturbation calculations with over 1 microsecond of aggregate sampling. During a research stay at Universitat Pompeu Fabra I applied the Alchemical Transfer Method with OpenMM. The results were published in the *Journal of Chemical Information and Modeling* (2024).

## Open source

In 2024 I was a Google Summer of Code mentor for DeepChem. I set the project roadmap and guided a student through the pull-request lifecycle, CI and code review until the work was merged into the core library. I also wrote DeepChem’s tutorial on modeling PROTACs and contributed protein sequence featurizers and documentation.
