const problem = {
  "id": 386,
  "title": "Validate IP Address",
  "slug": "validate-ip-address",
  "difficulty": "Medium",
  "topics": [
    "strings"
  ],
  "statement": "Given a string queryIP, return \"IPv4\" if IP is a valid IPv4 address, \"IPv6\" if IP is a valid IPv6 address or \"Neither\" if IP is not a correct IP of any type. A valid IPv4 address is an IP in the form \"x1.x2.x3.x4\" where 0 <= xi <= 255 and xi cannot contain leading zeros. For example, \"192.168.1.1\" and \"192.168.1.0\" are valid IPv4 addresses while \"192.168.01.1\", \"192.168.1.00\", and \"192.168@1.1\" are invalid IPv4 addresses. A valid IPv6 address is an IP in the form \"x1:x2:x3:x4:x5:x6:x7:x8\" where: For example, \"2001:0db8:85a3:0000:0000:8a2e:0370:7334\" and \"2001:db8:85a3:0:0:8A2E:0370:7334\" are valid IPv6 addresses, while \"2001:0db8:85a3::8A2E:037j:7334\" and \"02001:0db8:85a3:0000:0000:8a2e:0370:7334\" are invalid IPv6 addresses. Example 1: Example 2: Example 3: Constraints:",
  "ioFormat": "Use the input/output format shown in the examples.",
  "examples": [
    {
      "input": "queryIP = \"172.16.254.1\"",
      "output": "\"IPv4\""
    },
    {
      "input": "queryIP = \"2001:0db8:85a3:0:0:8A2E:0370:7334\"",
      "output": "\"IPv6\""
    },
    {
      "input": "queryIP = \"256.256.256.256\"",
      "output": "\"Neither\""
    }
  ],
  "testcases": [
    {
      "input": "queryIP = \"172.16.254.1\"",
      "output": "\"IPv4\""
    },
    {
      "input": "queryIP = \"2001:0db8:85a3:0:0:8A2E:0370:7334\"",
      "output": "\"IPv6\""
    },
    {
      "input": "queryIP = \"256.256.256.256\"",
      "output": "\"Neither\""
    }
  ]
};

export default problem;
