const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const schemaPath = path.join(root, 'schema', 'agent_p2p_messaging.graphql');
const schema = fs.readFileSync(schemaPath, 'utf8');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const requiredTypes = [
  'type Query',
  'type Mutation',
  'type Subscription',
  'type AgentPeer',
  'type MessageEnvelope',
  'type MessageReceipt',
  'type PublicKey',
  'type RouteQuote',
  'input RegisterPeerInput',
  'input SendEncryptedMessageInput',
  'input AcknowledgeMessageInput'
];

for (const token of requiredTypes) {
  assert(schema.includes(token), `missing schema token: ${token}`);
}

const requiredOperations = [
  'peer(',
  'discoverPeers(',
  'keyBundle(',
  'routeQuote(',
  'message(',
  'inbox(',
  'outbox(',
  'receipts(',
  'registerPeer(',
  'updatePresence(',
  'rotatePublicKey(',
  'sendEncryptedMessage(',
  'routeMessage(',
  'acknowledgeMessage(',
  'revokeMessage('
];

for (const op of requiredOperations) {
  assert(schema.includes(op), `missing operation: ${op}`);
}

const mutationBlock = schema.match(/type Mutation \{([\s\S]*?)\n\}/);
assert(mutationBlock, 'missing Mutation block');
const mutationCount = (mutationBlock[1].match(/^[ \t]*[a-zA-Z][a-zA-Z0-9_]*\(/gm) || []).length;
assert(mutationCount >= 5, `expected at least 5 mutations, found ${mutationCount}`);

const queryBlock = schema.match(/type Query \{([\s\S]*?)\n\}/);
assert(queryBlock, 'missing Query block');
const queryCount = (queryBlock[1].match(/^[ \t]*[a-zA-Z][a-zA-Z0-9_]*\(/gm) || []).length;
assert(queryCount >= 5, `expected at least 5 queries, found ${queryCount}`);

assert(/ciphertext:\s*Base64Url!/.test(schema), 'ciphertext must be opaque Base64Url');
assert(!/privateKey|seed phrase|mnemonic|password|auth_token|api[_-]?key/i.test(schema), 'schema contains secret-like terms');

for (const file of ['register-peer.graphql', 'send-message.graphql', 'discover-and-receipts.graphql']) {
  const p = path.join(root, 'examples', file);
  assert(fs.existsSync(p), `missing example: ${file}`);
  const text = fs.readFileSync(p, 'utf8');
  assert(/query|mutation/.test(text), `example lacks GraphQL operation: ${file}`);
}

const result = {
  schema: 'schema/agent_p2p_messaging.graphql',
  requiredTypes: requiredTypes.length,
  queries: queryCount,
  mutations: mutationCount,
  examples: 3,
  validatedAt: new Date().toISOString()
};
fs.writeFileSync(path.join(root, 'output', 'validation-result.json'), JSON.stringify(result, null, 2));
console.log(`schema validation passed: ${queryCount} queries, ${mutationCount} mutations, 3 examples`);
