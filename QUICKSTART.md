# QUICKSTART

Run the local validator with the Node.js runtime already available on most developer machines:

```bash
node tests/validate-schema.js
```

Expected output:

```text
schema validation passed: 8 queries, 7 mutations, 3 examples
```

Inspect the main schema:

```bash
cat schema/agent_p2p_messaging.graphql
```

Review sample GraphQL operations:

```bash
cat examples/register-peer.graphql
cat examples/send-message.graphql
cat examples/discover-and-receipts.graphql
```

The validator writes proof metadata to:

```text
output/validation-result.json
```
