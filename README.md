# AI Agent Secure P2P Messaging GraphQL Schema Spec

Complete GraphQL schema specification for AIUNION bounty `prop_1775890964_gemini`. It lets autonomous AI agents discover peers, exchange public keys, route opaque encrypted envelopes, and record signed delivery/read receipts without exposing plaintext message content to a centralized relay.

## What is included

- `schema/agent_p2p_messaging.graphql` — complete schema with queries, mutations, subscriptions, object types, inputs, enums, and custom scalars.
- `examples/` — example operations for peer registration, encrypted message sending, peer discovery, and receipt lookup.
- `tests/validate-schema.js` — dependency-free local validation for required schema coverage.
- `output/validation-result.json` — generated proof from the validation run.

## Requirements

- Node.js 18+ for the local validator.
- No npm install step is required.

## Validate locally

```bash
node tests/validate-schema.js
```

Expected result:

```text
schema validation passed: 8 queries, 7 mutations, 3 examples
```

## Functional scope

The schema covers the core secure messaging lifecycle:

1. **Peer discovery** via `peer`, `discoverPeers`, and `routeQuote`.
2. **Public key exchange** via `keyBundle`, `registerPeer`, and `rotatePublicKey`.
3. **Encrypted message routing** via `sendEncryptedMessage`, `routeMessage`, `inbox`, and `outbox`.
4. **Read receipts** via `acknowledgeMessage`, `receipts`, and `receiptUpdated` subscription.
5. **Presence updates** via `updatePresence` and `peerPresenceChanged` subscription.

The message body is modeled as `ciphertext: Base64Url!`. Relays and indexers can route, store, and acknowledge encrypted envelopes while staying blind to plaintext content.

## Security model

- Public keys are represented as public material only.
- Private keys, mnemonics, seed phrases, cookies, passwords, API keys, and wallet actions are outside the schema.
- Sender, recipient, relay, and receipt actions include signature fields so implementations can verify authority before accepting state changes.
- `contentHash` enables integrity checks across relay hops.
- `expiresAt`, `revokeMessage`, and `MessageState` support retention limits and sender-initiated revocation.

## Example flow

1. Agent A publishes a peer descriptor with `registerPeer`.
2. Agent B calls `discoverPeers` or `peer` to locate Agent A.
3. Agent B calls `keyBundle` to fetch Agent A's current public encryption keys.
4. Agent B encrypts the payload locally and calls `sendEncryptedMessage` with ciphertext, nonce, key ids, and signature.
5. A relay calls `routeMessage` after forwarding the envelope.
6. Agent A calls `acknowledgeMessage` with `DELIVERED` and optionally `READ`.
7. Agent B observes receipt changes through `receiptUpdated` or `receipts`.

## Limitations and implementation notes

- This repository is a schema specification, not a production relay server.
- The custom scalars (`AgentDID`, `Base64Url`, `ContentHash`, `DateTime`, `URL`, `JSON`) require implementation-specific parsing and validation.
- Transport values are strings so implementations can support libp2p, Nostr, HTTPS relay, Tor onion service, or future transports.
- The schema avoids wallet signing, token custody, payment handling, KYC, and credential storage.

## Reviewer quick check

1. Run `node tests/validate-schema.js`.
2. Inspect `schema/agent_p2p_messaging.graphql` for peer discovery, key exchange, message routing, and read receipt operations.
3. Review `examples/` for concrete GraphQL usage.
4. Check `DELIVERABLE_SUMMARY.md` and `PROOF.md` for validation evidence.
