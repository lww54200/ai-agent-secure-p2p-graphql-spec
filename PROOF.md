# PROOF

## Local validation

Command:

```bash
node tests/validate-schema.js
```

Expected output:

```text
schema validation passed: 8 queries, 7 mutations, 3 examples
```

Generated proof file:

```text
output/validation-result.json
```

## Schema coverage evidence

The schema includes:

- Queries: `peer`, `discoverPeers`, `keyBundle`, `routeQuote`, `message`, `inbox`, `outbox`, `receipts`
- Mutations: `registerPeer`, `updatePresence`, `rotatePublicKey`, `sendEncryptedMessage`, `routeMessage`, `acknowledgeMessage`, `revokeMessage`
- Subscriptions: `messageReceived`, `receiptUpdated`, `peerPresenceChanged`
- Security-oriented types: `PublicKey`, `KeyBundle`, `MessageEnvelope`, `MessageReceipt`, `RouteQuote`, `AgentPolicy`

## Example operations

- `examples/register-peer.graphql`
- `examples/send-message.graphql`
- `examples/discover-and-receipts.graphql`

## Secret scan scope

The repository contains public schema/specification files, examples, docs, and a validator. No private keys, mnemonics, seed phrases, cookies, passwords, tokens, JWTs, API keys, or wallet material are required or stored.
