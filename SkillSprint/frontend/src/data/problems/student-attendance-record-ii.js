const problem = {
  "id": 451,
  "title": "Student Attendance Record II",
  "slug": "student-attendance-record-ii",
  "difficulty": "Hard",
  "topics": [
    "dp"
  ],
  "statement": "An attendance record for a student can be represented as a string where each character signifies whether the student was absent, late, or present on that day. The record only contains the following three characters: Any student is eligible for an attendance award if they meet both of the following criteria: Given an integer n, return the number of possible attendance records of length n that make a student eligible for an attendance award. The answer may be very large, so return it modulo 109 + 7. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "n = 2",
      "output": "8"
    },
    {
      "input": "n = 1",
      "output": "3"
    },
    {
      "input": "n = 10101",
      "output": "183236316"
    }
  ],
  "testcases": [
    {
      "input": "n = 2",
      "output": "8"
    },
    {
      "input": "n = 1",
      "output": "3"
    },
    {
      "input": "n = 10101",
      "output": "183236316"
    }
  ]
};

export default problem;
