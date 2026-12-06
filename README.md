# Coding Variant Consequence Analyzer

A lightweight, educational bioinformatics tool built in Python to simulate genetic mutations in coding DNA sequences (CDS), translate reference and mutated sequences into amino acid chains, and classify the resulting protein consequences.

Developed as part of Bioinformatics coursework (connecting **Lab 2: Translation** and **Lab 3: Genetic Variants**).

---

## Overview

Understanding how nucleotide-level changes affect protein structure is a foundational concept in molecular biology and computational genomics. This tool takes a validated coding DNA sequence and a variant specification (substitution, insertion, or deletion), applies the mutation non-destructively, translates both sequences using the standard genetic code, and outputs a structured clinical/educational annotation report.

### Supported Variant Types & Consequences
* **Substitutions (SNVs):**
  * **Synonymous (Silent):** Codon changes, but the encoded amino acid remains identical.
  * **Missense:** Codon changes, resulting in a different amino acid substitution.
  * **Nonsense:** Codon changes into a premature stop codon (`*` / `Ter`), truncating the protein.
* **Insertions & Deletions (Indels):**
  * **In-Frame Indel:** Insertion or deletion of nucleotides in multiples of 3, adding or removing whole amino acids without disrupting the downstream reading frame.
  * **Frameshift (`fs`):** Insertion or deletion of nucleotides not divisible by 3, shifting the downstream reading frame and altering all subsequent amino acids until a stop codon is encountered.

---

## Core Features

1. **Input & Coordinate Validation:** Ensures valid DNA characters (`A`, `T`, `C`, `G`), verifies open reading frame integrity (e.g., start codon `ATG`, length divisible by 3), and enforces an explicit **1-based coordinate convention** (standard HGVS-like indexing).
2. **Non-Destructive Sequence Mutation:** Applies substitutions, insertions, and deletions to a copy of the sequence while preserving the original reference sequence intact.
3. **Codon & Protein Translation:** Uses standard genetic code dictionaries to translate DNA triplets into single-letter and three-letter amino acid representations.
4. **Consequence Classification Engine:** Compares reference vs. altered codons and polypeptide chains to determine exact molecular consequences and highlight the altered protein region.
5. **Structured Reporting:** Supports batch processing from synthetic variant tables (CSV/TSV) and generates clean before-and-after alignments alongside structured summary reports.

---

## Coordinate Convention

This project uses **1-based closed indexing** (consistent with standard biological notation):
* The first nucleotide of the coding sequence is at position `1`.
* **Substitution (`SUB`):** Replaces the nucleotide(s) starting at `pos` (e.g., `pos=4, ref="G", alt="A"`).
* **Deletion (`DEL`):** Removes `length` nucleotides starting at `pos` (e.g., `pos=7, ref="ATG", alt="-"`).
* **Insertion (`INS`):** Inserts `alt` nucleotides immediately *after* `pos` (e.g., `pos=3, ref="-", alt="G"`).

---
