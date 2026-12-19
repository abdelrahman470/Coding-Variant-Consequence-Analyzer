# Coding Variant Consequence Analyzer

🔗 **Live Demo:** [https://abdelrahman470.github.io/Coding-Variant-Consequence-Analyzer/](https://abdelrahman470.github.io/Coding-Variant-Consequence-Analyzer/)

**[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://abdelrahman470.github.io/Coding-Variant-Consequence-Analyzer/)**

A lightweight, educational bioinformatics tool built with plain HTML, CSS and JavaScript. It simulates genetic mutations in coding DNA sequences (CDS), translates the reference and mutated sequences into amino acid chains, and classifies the resulting protein consequences.

Developed as part of Bioinformatics coursework (connecting **Lab 2: Translation** and **Lab 3: Genetic Variants**).

No build step, no dependencies, no server. Open `index.html` in a browser and it works.

> The user interface is in Arabic (right-to-left). Sequences, variant types and consequence names stay in English.

---

## Overview

Understanding how nucleotide-level changes affect protein structure is a foundational concept in molecular biology and computational genomics. This tool takes a validated coding DNA sequence and a variant specification (substitution, insertion, or deletion), applies the mutation to a copy of the sequence, translates both sequences using the standard genetic code, and reports the molecular consequence.

## Supported Variant Types and Consequences

**Substitutions (SNVs and multi-nucleotide)**

| Consequence | Meaning |
|---|---|
| Synonymous (Silent) | The codon changes but the encoded amino acid stays the same. |
| Missense | The codon changes and encodes a different amino acid. |
| Nonsense | The codon becomes a premature stop codon (`*` / `Ter`), truncating the protein. |
| Start-loss | The start codon (`ATG`) is destroyed. |
| Stop-loss | The stop codon is changed, so the protein is extended. |

**Insertions and Deletions (indels)**

| Consequence | Meaning |
|---|---|
| In-frame insertion / deletion | Nucleotides are added or removed in multiples of 3, so whole amino acids are added or removed without shifting the downstream reading frame. |
| Frameshift (`fs`) | The change is not a multiple of 3, so the reading frame shifts and every downstream amino acid changes until a stop codon is found (or never). |

## Core Features

1. **Input and coordinate validation:** only `A`, `T`, `C`, `G` are accepted; the sequence must start with `ATG` and its length must be divisible by 3. The `ref` value you provide must match the sequence at the given position.
2. **Non-destructive mutation:** substitutions, insertions and deletions are applied to a copy. The reference sequence is never modified.
3. **Codon and protein translation:** uses the standard genetic code and shows proteins in one-letter and three-letter notation. Translation stops at the first stop codon.
4. **Consequence classification:** compares the reference and mutated proteins, finds the first difference, and classifies the variant. A simplified HGVS-style protein notation is shown (for example `p.Ala2Thr`).
5. **Reporting:** a before/after protein alignment with the changed region highlighted, plus batch processing from CSV/TSV text with CSV download.

## Coordinate Convention

The project uses **1-based** indexing, consistent with standard biological notation. The first nucleotide of the coding sequence is position `1`.

| Type | Behavior | Example |
|---|---|---|
| `SUB` | Replaces the nucleotides starting at `pos` (`ref` and `alt` must have the same length). | `pos=4, ref="G", alt="A"` |
| `DEL` | Removes `ref` starting at `pos`. | `pos=7, ref="ATT", alt="-"` |
| `INS` | Inserts `alt` immediately **after** `pos`. | `pos=3, ref="-", alt="G"` |

## Getting Started

```bash
git clone <your-repository-url>
cd variant-analyzer
```

Then open `index.html` in any modern browser (double-click the file). Nothing needs to be installed.

## Usage

1. **Reference CDS:** paste a sequence, or click the example button to load one.
2. **Single variant:** choose `SUB`, `INS` or `DEL`, then fill `pos`, `ref` and `alt` and click the analyze button.
3. **Batch:** paste a CSV or TSV table with the columns below, click the batch analyze button, and optionally download the results as CSV.

```csv
id,type,pos,ref,alt
v1,SUB,6,C,T
v2,SUB,4,G,A
v3,SUB,10,GT,TA
v4,INS,3,-,G
v5,DEL,7,ATT,-
v6,DEL,10,G,-
v7,INS,6,-,TTT
```

## Worked Examples

Reference CDS:

```
ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG
```

```
ATG GCC ATT GTA ATG GGC CGC TGA
 M   A   I   V   M   G   R   *      ->  MAIVMGR*
```

| Input | Result | Protein |
|---|---|---|
| `SUB, pos=4, ref=G, alt=A` | Missense, `p.Ala2Thr` | `MTIVMGR*` |
| `SUB, pos=6, ref=C, alt=T` | Synonymous (Silent), `p.(=)` | `MAIVMGR*` |
| `SUB, pos=10, ref=GT, alt=TA` | Nonsense, `p.Val4Ter` | `MAI*` |
| `INS, pos=3, ref=-, alt=G` | Frameshift, `p.Ala2Glyfs*?` | `MGHCNGPLKGCPI` |

## Project Structure

```
variant-analyzer/
├── index.html          # Page structure
├── css/
│   └── style.css       # Styling (light and dark mode)
└── js/
    ├── geneticCode.js  # Codon table and amino acid names
    ├── translation.js  # DNA to protein translation
    ├── validation.js   # Sequence validation
    ├── mutation.js     # SUB / INS / DEL applied to a copy
    ├── classifier.js   # Consequence classification
    ├── analyzer.js     # Pipeline: mutate, translate, classify
    ├── report.js       # HTML, table and CSV output
    └── main.js         # UI events and input handling
```

Scripts are plain files loaded in order from `index.html` (no modules or bundler). Each file depends only on the ones loaded before it.

## How It Works

```
raw text -> validateSequence -> applyVariant -> translateDna (x2) -> classifyVariant -> buildResultHtml
```

## Limitations

- Educational tool: it uses the standard genetic code only (no mitochondrial or other codon tables).
- Protein notation is a simplified HGVS-style format, not a full HGVS implementation.
- Variants are analyzed one at a time against the reference; combined variants are not supported.
- Only the coding sequence is analyzed (no introns, splice sites, UTRs, or regulatory effects).
- Classification compares full translated proteins up to the first stop codon.

## License

MIT License.
