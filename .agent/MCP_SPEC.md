# MCP Specification

## 1. Purpose

The Smriti MCP server provides a standardized interface through which external AI applications and agentic tools can securely access and write a user's persistent Smriti context.

Smriti uses MCP as an interoperability layer between:

```text
External AI / Agent
        ↓
     MCP
        ↓
     Smriti
        ↓
   User Context
        ↓
    Pinecone
```

The MCP layer is intentionally small for the prototype.

It exposes only:

* `read_context`
* `write_context`

The MCP server must not become a general-purpose agent platform, Pinecone administration layer, or context-management marketplace.

---

# 2. MCP Architecture

Smriti uses **one shared MCP server** for all users.

There is not one MCP server per user.

There is not one MCP deployment per user.

Conceptually:

```text
                    Smriti MCP Server
                           │
                https://mcp.example.com/mcp
                           │
          ┌────────────────┼────────────────┐
          │                │                │
       User A            User B           User C
       API Key A         API Key B        API Key C
          │                │                │
       Contexts           Contexts         Contexts
          │                │                │
       Pinecone           Pinecone         Pinecone
```

The MCP server is a shared multi-tenant service.

User isolation is enforced at the authentication and authorization layers.

---

# 3. Single MCP Endpoint

The prototype uses one MCP endpoint:

```text
https://mcp.example.com/mcp
```

The actual production hostname may differ based on deployment configuration.

The endpoint is shared by all Smriti users.

The endpoint itself does not identify a particular user.

The user's API key identifies and authenticates the user.

Therefore:

```text
MCP Endpoint
+
User API Key
=
Authenticated Smriti MCP Session
```

Do not generate a unique MCP URL for every user.

Do not generate a new endpoint for every external AI application.

Do not create a new MCP server when a user connects another AI application.

---

# 4. One MCP Identity Per User

Each Smriti user has **one MCP identity**.

The relationship is:

```text
User
  │
  └── MCP Identity
         │
         └── One API Key
```

A user must not have multiple active MCP identities in the prototype.

The system should not expose a "Create MCP Connection" model where users can create:

```text
MCP Connection 1
MCP Connection 2
MCP Connection 3
```

Instead, the user has one MCP identity that can be used with any MCP-compatible external application.

For example:

```text
User
 │
 └── Smriti MCP Identity
       │
       └── API Key
             │
       ┌─────┼─────┐
       ↓     ↓     ↓
    Claude Cursor Other
```

The same API key can be configured in multiple supported MCP clients.

---

# 5. MCP API Key

Each user receives one unique API key for MCP access.

Example:

```text
smr_xxxxxxxxxxxxxxxxxxxxxxxxx
```

The exact key format may be determined by the implementation.

The API key must be:

* cryptographically random
* sufficiently long
* non-sequential
* difficult to guess
* unique
* associated with exactly one Smriti user

The API key is both:

1. the credential presented by the MCP client
2. the identifier used by Smriti to resolve the authenticated user

The API key must not contain readable personal information.

Do not construct keys from:

```text
user ID
email address
name
timestamp
chat ID
```

---

# 6. API Key Authentication

The MCP client supplies the API key when connecting to Smriti.

The MCP server validates the key before allowing access to any MCP tool.

Conceptually:

```text
MCP Client
    │
    │ API Key
    ▼
Smriti MCP Server
    │
    │ Validate key
    ▼
MCP Identity
    │
    │ Resolve user
    ▼
Smriti User
```

After authentication, all subsequent authorization decisions must be based on the authenticated user.

The client must not be able to override the authenticated user by submitting another:

```text
user_id
email
account_id
```

---

# 7. API Key Storage

The raw API key must not be stored unnecessarily in plaintext.

The preferred representation is:

```text
MCPIdentity
├── id
├── user_id
├── key_hash
├── status
├── created_at
├── updated_at
└── last_used_at
```

The raw API key should only be displayed to the user at the appropriate point when it is generated or regenerated.

After that, the dashboard should not expose the complete secret again unless the product explicitly implements a secure secret-retrieval mechanism.

The API key must never appear in:

* application logs
* error messages
* Pinecone metadata
* context records
* MCP tool results
* publicly accessible API responses
* client-side source code

---

# 8. API Key Regeneration

The user may regenerate their MCP API key.

When regeneration occurs:

```text
Old API Key
     ↓
Immediately invalidated

New API Key
     ↓
Active
```

There must still be only one active API key for the user.

Regeneration effectively revokes access for every external MCP client currently using the previous key.

This provides a simple way for the user to revoke all MCP access without managing multiple credentials.

Do not implement a complex credential-management system for the prototype.

---

# 9. MCP Identity Lifecycle

The MCP identity is associated with the user's Smriti account.

Conceptually:

```text
Google Account
      ↓
Smriti User
      ↓
MCP Identity
      ↓
One API Key
```

When the MCP identity is created, the system generates the user's API key.

The identity remains associated with that user.

The user does not need to create another identity when connecting another MCP-compatible AI application.

The prototype should support:

* MCP identity creation
* API key display at creation
* API key regeneration
* API key revocation through regeneration or account-level deactivation
* API key authentication
* MCP access status

---

# 10. MCP Request Resolution

Every authenticated MCP request must resolve through the following chain:

```text
MCP Request
    │
    ▼
API Key
    │
    ▼
MCP Identity
    │
    ▼
Smriti User
    │
    ▼
User's Pinecone Connection
    │
    ▼
Requested Chat / Context
    │
    ▼
Pinecone Namespace
    │
    ▼
Context Operation
```

The MCP client must never directly select another user's:

* user ID
* Pinecone connection
* Pinecone API key
* Pinecone index
* Pinecone namespace

These values must be resolved server-side.

---

# 11. User Isolation

The MCP server is multi-tenant.

The API key establishes the tenant boundary.

For example:

```text
API Key A
    ↓
User A
    ↓
User A's Pinecone
    ↓
User A's contexts
```

and:

```text
API Key B
    ↓
User B
    ↓
User B's Pinecone
    ↓
User B's contexts
```

API Key A must never provide access to User B's resources.

This includes:

* contexts
* chat metadata
* Pinecone credentials
* Pinecone index
* Pinecone namespaces
* context records
* MCP identity information

The MCP server must perform server-side ownership validation before every context operation.

---

# 12. Context Model

A user can have multiple Smriti contexts.

For example:

```text
User
│
├── LLM
├── Biodegradable
├── Raw Abroad
└── Research
```

The MCP identity is **not** a context.

It only authenticates the user.

Therefore:

```text
One User
│
├── One MCP Identity
│      └── One API Key
│
└── Multiple Contexts
       ├── LLM
       ├── Biodegradable
       ├── Raw Abroad
       └── Research
```

The API key identifies the user.

The requested chat/context identifies which context belonging to that user should be accessed.

---

# 13. Context Routing

The human-facing context convention remains:

```text
/UCL/<chat>
```

Examples:

```text
/UCL/llm
/UCL/biodegradable
/UCL/raw-abroad
```

The `/UCL/<chat>` convention is a routing convention for AI clients and users.

It does not represent a separate MCP endpoint.

For example:

```text
/UCL/llm
```

means the AI client intends to work with the user's `llm` context.

The MCP request should ultimately provide structured arguments such as:

```json
{
  "chat": "llm",
  "query": "What did we decide about retrieval architecture?"
}
```

The MCP server should operate on the authenticated user's `llm` context.

---

# 14. MCP Tools

The prototype exposes exactly two MCP tools.

## 14.1 `read_context`

Purpose:

Retrieve relevant persistent context from a selected Smriti context.

Schema:

```json
{
  "chat": "llm",
  "query": "What did we decide about retrieval architecture?"
}
```

Parameters:

### `chat`

Type:

```text
string
```

Description:

The name or identifier of the Smriti context to search.

The context must belong to the authenticated user.

### `query`

Type:

```text
string
```

Description:

The semantic search query used to retrieve relevant context.

The server performs the required vector retrieval against the user's Pinecone namespace.

The tool must never search contexts belonging to another user.

---

# 15. `write_context`

Purpose:

Persist new information into a selected Smriti context.

Schema:

```json
{
  "chat": "llm",
  "content": "We decided to use Pinecone for the prototype."
}
```

Parameters:

### `chat`

Type:

```text
string
```

Description:

The Smriti context into which the information should be written.

The context must belong to the authenticated user.

### `content`

Type:

```text
string
```

Description:

The information that should be persisted as context.

The server generates the appropriate embedding and stores the resulting record in the user's corresponding Pinecone namespace.

---

# 16. No Additional MCP Tools

The prototype must expose only:

```text
read_context
write_context
```

Do not add:

```text
delete_context
summarize_context
list_context
create_context
delete_chat
merge_context
classify_context
search_all_contexts
```

unless the specification is explicitly changed later.

The MCP server should remain intentionally small.

---

# 17. `read_context` Request Flow

A read operation should follow this general flow:

```text
External AI
     │
     │ read_context(chat, query)
     ▼
MCP Server
     │
     ▼
Validate API Key
     │
     ▼
Resolve MCP Identity
     │
     ▼
Resolve User
     │
     ▼
Resolve User's Chat
     │
     ▼
Verify Ownership
     │
     ▼
Resolve Pinecone Connection
     │
     ▼
Resolve Chat Namespace
     │
     ▼
Perform Vector Search
     │
     ▼
Return Relevant Context
```

The exact embedding/search implementation should follow the implementation defined by the rest of the Smriti architecture.

Do not introduce an unnecessarily complex retrieval pipeline.

---

# 18. `write_context` Request Flow

A write operation should follow:

```text
External AI
     │
     │ write_context(chat, content)
     ▼
MCP Server
     │
     ▼
Validate API Key
     │
     ▼
Resolve MCP Identity
     │
     ▼
Resolve User
     │
     ▼
Resolve User's Chat
     │
     ▼
Verify Ownership
     │
     ▼
Resolve Pinecone Connection
     │
     ▼
Resolve Chat Namespace
     │
     ▼
Generate Embedding
     │
     ▼
Upsert Context Record
     │
     ▼
Return Success
```

A context written through MCP must subsequently be retrievable through the Smriti dashboard.

---

# 19. Pinecone Access

The MCP server must never ask the MCP client for the user's Pinecone credentials.

The MCP server obtains the user's Pinecone connection from the authenticated Smriti user.

Conceptually:

```text
API Key
   ↓
User
   ↓
PineconeConnection
   ↓
Pinecone
```

The MCP client should never have access to:

```text
Pinecone API Key
Pinecone Host
Internal connection credentials
```

unless those values are intentionally exposed by another explicitly defined product feature, which is outside this prototype.

---

# 20. MCP and Pinecone Isolation

The API key determines which Pinecone connection can be used.

The `chat` determines which namespace can be accessed.

Therefore:

```text
API Key
    ↓
User
    ↓
Pinecone Connection
    ↓
Chat
    ↓
Namespace
```

The client cannot independently choose:

```text
user
index
namespace
pinecone credentials
```

This is an important security boundary.

---

# 21. Authentication Errors

The MCP server should return clear structured errors.

Required conceptual error cases include:

```text
AUTHENTICATION_REQUIRED
MCP_API_KEY_INVALID
MCP_API_KEY_REVOKED
MCP_IDENTITY_NOT_FOUND
CHAT_NOT_FOUND
CHAT_ACCESS_DENIED
PINECONE_NOT_CONNECTED
PINECONE_OPERATION_FAILED
```

Do not expose sensitive implementation details through these errors.

Do not return:

* API keys
* database credentials
* Pinecone credentials
* stack traces
* internal infrastructure information

---

# 22. MCP API Key Header

The implementation should use a standard secure authentication mechanism supported by the MCP transport/client being used.

The exact header/configuration should follow the selected MCP SDK and deployment mechanism.

Conceptually:

```text
Authorization: Bearer <Smriti API Key>
```

may be used where appropriate.

Do not hard-code a custom authentication protocol if the MCP transport already provides an appropriate standard mechanism.

The important requirement is:

```text
MCP Request
    ↓
Authenticated using Smriti API Key
```

---

# 23. Dashboard MCP Page

The Smriti dashboard should expose one MCP configuration for the user.

Conceptually:

```text
MCP

Connect your AI tools to Smriti.

MCP Endpoint

https://mcp.example.com/mcp

API Key

smr_••••••••••••••••

[Copy API Key]

[Regenerate API Key]
```

The UI should not contain:

```text
Create MCP Connection
Create Another Connection
Connection 1
Connection 2
Connection 3
```

There is one MCP identity per user.

---

# 24. External MCP Clients

The same Smriti MCP endpoint and API key can be configured in multiple external AI applications.

Example:

```text
Smriti
   │
   ├── Endpoint
   │      https://mcp.example.com/mcp
   │
   └── API Key
          smr_xxxxxxxxx
                 │
       ┌─────────┼─────────┐
       ↓         ↓         ↓
    Client A  Client B  Client C
```

Each client authenticates as the same Smriti user when using the same API key.

The MCP server does not need to maintain a separate Smriti connection object for each client.

---

# 25. MCP Does Not Manage External Clients

Smriti does not need to know:

* how many AI clients use the API key
* which specific AI application is using it
* which client configuration stores the key

The external client manages its own MCP configuration.

Smriti only provides:

```text
MCP Endpoint
+
API Key
```

and securely handles the resulting requests.

---

# 26. Revocation

The user must have a simple way to invalidate the current MCP credential.

The simplest prototype behavior is API key regeneration.

When regeneration occurs:

```text
Old Key → Revoked
New Key → Active
```

All clients using the old key will lose MCP access until they are updated with the new key.

Do not build separate per-client revocation for the prototype.

---

# 27. Data Model Relationship

The control-plane database should use a one-to-one relationship:

```text
User
  │
  ├── PineconeConnection
  │
  ├── MCPIdentity
  │
  └── Chat[]
```

Conceptual MCP identity:

```text
MCPIdentity
------------
id
user_id
key_hash
status
created_at
updated_at
last_used_at
```

The `user_id` must uniquely identify the owning Smriti user.

There should be no one-to-many `MCPConnection[]` relationship.

---

# 28. Security Requirements

The MCP implementation must enforce:

1. Every request is authenticated.
2. API keys are unpredictable.
3. API keys are securely stored.
4. API keys are never logged.
5. User identity comes from the authenticated API key.
6. Client-provided user IDs are never trusted.
7. Chat ownership is verified server-side.
8. Pinecone connections are resolved server-side.
9. Pinecone credentials are never exposed to MCP clients.
10. Users cannot access other users' namespaces.
11. Users cannot select arbitrary Pinecone indexes.
12. Users cannot select arbitrary namespaces.
13. Regenerated API keys invalidate previous keys.

---

# 29. Prototype Scope

The MCP prototype intentionally supports only:

```text
One shared MCP server
One MCP endpoint
One MCP identity per user
One active API key per user
Multiple contexts per user
read_context
write_context
```

Nothing more is required for the initial implementation.

---

# 30. Explicitly Out of Scope

Do not implement:

```text
Multiple MCP servers per user
Multiple MCP endpoints per user
Multiple active API keys per user
Per-client MCP credentials
MCP marketplace
MCP server aggregation
External MCP server proxying
MCP server discovery platform
OAuth-based multi-application account management
Complex API key scopes
Fine-grained API key permissions
Enterprise API key management
API key analytics
Complex credential rotation infrastructure
```

These may be considered in a future version if required.

---

# 31. Final Architecture

The final prototype should follow this model:

```text
                         SMRITI
             Universal Context Layer
                         │
                         │
          ┌──────────────┴──────────────┐
          │                             │
       Web App                       MCP Server
          │                             │
          │                    One Shared Endpoint
          │                             │
          │                  /mcp
          │                             │
          │                         API Key
          │                             │
          └──────────────┬──────────────┘
                         │
                       User
                         │
          ┌──────────────┼──────────────┐
          │              │              │
       Context 1      Context 2      Context 3
          │              │              │
       Namespace      Namespace      Namespace
          └──────────────┼──────────────┘
                         │
                      Pinecone
```

The fundamental relationship is:

```text
One Smriti User
        ↓
One MCP Endpoint
        ↓
One API Key
        ↓
User's Multiple Isolated Contexts
```

The API key authenticates the user.

The context/chat identifies the specific context.

Pinecone stores the actual context data.

The MCP server provides the secure interoperability layer.

The system should remain simple, secure, and easy to understand.
