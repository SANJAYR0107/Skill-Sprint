const problem = {
  "id": 179,
  "title": "Repeated DNA Sequences",
  "slug": "repeated-dna-sequences",
  "difficulty": "Medium",
  "topics": [
    "hash",
    "strings"
  ],
  "statement": "The DNA sequence is composed of a series of nucleotides abbreviated as 'A', 'C', 'G', and 'T'. When studying DNA, it is useful to identify repeated sequences within the DNA. Given a string s that represents a DNA sequence, return all the 10-letter-long sequences (substrings) that occur more than once in a DNA molecule. You may return the answer in any order. Example 1: Example 2: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"",
      "output": "[\"AAAAACCCCC\",\"CCCCCAAAAA\"]"
    },
    {
      "input": "s = \"AAAAAAAAAAAAA\"",
      "output": "[\"AAAAAAAAAA\"]"
    }
  ],
  "testcases": [
    {
      "input": "s = \"AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT\"",
      "output": "[\"AAAAACCCCC\",\"CCCCCAAAAA\"]"
    },
    {
      "input": "s = \"AAAAAAAAAAAAA\"",
      "output": "[\"AAAAAAAAAA\"]"
    }
  ]
};

export default problem;
