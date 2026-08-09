import { MicroCourseTrack } from "../types";

export const FRONTEND_API_SECURITY_TRACK: MicroCourseTrack = {
  id: "frontend-api-security",
  numberTag: "01",
  title: "Frontend API Security",
  category: "frontend",
  subtitle: "Understanding how to manage secrets before they reach the client browser.",
  phase1: {
    phaseTag: "Phase 01",
    title: "Frontend API Security",
    subtitle:
      "The initial line of defense. Understanding how to manage secrets before they reach the client browser.",
    sections: [
      {
        heading: "The Peril of Client-Side Secrets",
        content:
          "When developing web applications, it is a fundamental truth that anything sent to the client's browser can be read by the client. This includes HTML, CSS, JavaScript, and crucially, any API keys or configuration strings embedded within that code.\n\nA common architectural misstep is placing sensitive credentials directly into frontend source files. If a third-party service requires an API key for authentication, exposing this key in the browser allows malicious actors to impersonate your application, potentially incurring massive costs or accessing private data.",
      },
      {
        heading: "Environment Variables (.env)",
        content:
          "The standard practice for managing secrets during development is utilizing environment variables, often stored in a `.env` file. These files are kept out of version control (via `.gitignore`) and provide configuration to the application environment, not the raw source code.",
        codeSnippet: {
          filename: ".env",
          code: `# INSECURE: Do not prefix with VITE_ or NEXT_PUBLIC_ if it must remain secret.
SECRET_DATABASE_URL="postgres://user:pass@host/db"
STRIPE_SECRET_KEY="sk_test_12345"

# SECURE: Safe for frontend exposure (public keys).
VITE_PUBLIC_API_URL="https://api.example.com"`,
          caption:
            "Note: Modern frameworks like Vite or Next.js use prefixes (e.g., VITE_, NEXT_PUBLIC_) to explicitly expose certain variables to the browser. Only use these for truly public data.",
        },
      },
      {
        heading: "Backend Proxy Pattern",
        content:
          "To use sensitive APIs safely, route client requests through your own backend service (e.g. Express, Next.js API route, or Cloud Run). Your backend securely appends the private API key and forwards the request to the external provider, preventing the client bundle from ever touching secret keys.",
      },
    ],
  },
  phase2: {
    phaseTag: "Phase 02",
    title: "Hiding Environment Variables in Vite",
    description:
      "When working with Vite, environment variables are exposed to the client by default if they are prefixed with VITE_. However, variables without this prefix are kept strictly on the server-side during the build process.",
    quote:
      '"Never prefix secrets with VITE_ unless you explicitly intend for them to be visible in the browser\'s source code."',
    exercises: [
      {
        id: "ex-1",
        title: "exercise 01/02",
        filename: ".env",
        instructions:
          "In the exercise below, ensure that the secret API key remains hidden from the client bundle while the public API URL remains accessible.",
        codeBefore: `# Public API Endpoint
VITE_API_URL=https://api.example.com

# Secret API Key (Do not expose to client)`,
        placeholder: "API_KEY",
        expectedAnswer: "API_KEY",
        codeAfter: "=super_secret_token_123",
        mainJsSnippet: `// main.js behavior in Vite:
console.log(import.meta.env.VITE_API_URL); // Prints "https://api.example.com"
console.log(import.meta.env.API_KEY);      // Undefined on client (Secure!)`,
      },
      {
        id: "ex-2",
        title: "exercise 02/02",
        filename: "vite.config.js",
        instructions:
          "Specify the prefix for client-accessible variables to keep custom server variables isolated.",
        codeBefore: `export default defineConfig({
  // Only variables starting with this prefix are exposed to client bundle:
  envPrefix: "`,
        placeholder: "VITE_",
        expectedAnswer: "VITE_",
        codeAfter: `",
});`,
        mainJsSnippet: `// All non-prefixed variables remain private on Node.js server instance!`,
      },
    ],
  },
  phase3: {
    phaseTag: "Phase 3: Security & Build",
    title: "Testing Your Knowledge",
    questions: [
      {
        id: "q-1",
        number: "Question 01",
        questionText:
          "Where should sensitive API keys be stored in a Vite project to prevent accidental exposure?",
        options: [
          {
            id: "a",
            text: "In the vite.config.js file as inline constants.",
            isCorrect: false,
            feedbackTag: "Inlined into JS bundle",
          },
          {
            id: "b",
            text: "In a .env file prefixed with VITE_.",
            isCorrect: false,
            feedbackTag: "Exposes key to client",
          },
          {
            id: "c",
            text: "In a .env file without a specific prefix, accessed only via backend services.",
            isCorrect: true,
            feedbackTag: "Secure & private",
          },
          {
            id: "d",
            text: "Directly inside the React components fetching the data.",
            isCorrect: false,
            feedbackTag: "Publicly visible in browser",
          },
        ],
        explanation:
          "Variables prefixed with VITE_ are injected into the client bundle at build time. Secrets must omit the prefix and stay on the server side.",
      },
      {
        id: "q-2",
        number: "Question 02",
        questionText:
          "Why is inspecting the browser's Network tab or JavaScript bundle sufficient to steal client-embedded API keys?",
        options: [
          {
            id: "a",
            text: "Browsers compile JavaScript into binary code that cannot be read.",
            isCorrect: false,
            feedbackTag: "JS is source/plain text",
          },
          {
            id: "b",
            text: "Anything transmitted to or run in the browser can be inspected via DevTools.",
            isCorrect: true,
            feedbackTag: "Correct security principle",
          },
          {
            id: "c",
            text: "HTTPS automatically encrypts variables inside the React bundle.",
            isCorrect: false,
            feedbackTag: "HTTPS only encrypts transit",
          },
        ],
        explanation:
          "Client-side code is delivered in plain text or minified JS to the user's browser, where DevTools allows reading all variables.",
      },
      {
        id: "q-3",
        number: "Question 03",
        questionText:
          "What is the primary role of a server-side proxy route when making requests to paid third-party APIs?",
        options: [
          {
            id: "a",
            text: "To speed up HTTP request latency by 10x.",
            isCorrect: false,
            feedbackTag: "Proxy adds 1 network hop",
          },
          {
            id: "b",
            text: "To hide secret API credentials and enforce rate limits before forwarding to the external API.",
            isCorrect: true,
            feedbackTag: "Recommended architecture",
          },
          {
            id: "c",
            text: "To disable CORS on the target third-party server permanently.",
            isCorrect: false,
            feedbackTag: "Misunderstands CORS",
          },
        ],
        explanation:
          "A proxy route holds the secret key in server memory, forwards sanitized requests, and protects against key abuse.",
      },
    ],
  },
  phase4: {
    phaseTag: "Phase 4: Practical Challenge",
    title: "Practical Challenge",
    scenarioTitle: "Scenario: 'Implement a proxy server to hide your API keys'",
    scenarioDescription:
      "Construct a lightweight Node.js/Express server that securely forwards client requests to an external API, ensuring your authentication tokens remain hidden from the client bundle.",
    starterCode: `// Begin your implementation here...
const express = require('express');
const app = express();
app.use(express.json());

const SECRET_API_KEY = process.env.PAYMENT_SECRET_KEY;

app.post('/api/charge', async (req, res) => {
  try {
    // 1. Forward request to external payment provider using secret key
    const response = await fetch('https://api.paymentprovider.com/v1/charge', {
      method: 'POST',
      headers: {
        'Authorization': \`Bearer \${SECRET_API_KEY}\`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(req.body)
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Payment processing failed' });
  }
});

app.listen(3000, () => console.log('Proxy listening on port 3000'));`,
  },
};

export const SUGGESTED_TRACKS: MicroCourseTrack[] = [
  FRONTEND_API_SECURITY_TRACK,
  {
    id: "advanced-react-patterns",
    numberTag: "02",
    title: "Advanced React Patterns",
    category: "frontend",
    subtitle: "Master compound components, custom hooks, and render props for scalable UI architectures.",
    phase1: {
      phaseTag: "Phase 01",
      title: "Advanced React Patterns",
      subtitle: "Deconstructing compound components and flexible layout composition.",
      sections: [
        {
          heading: "Compound Components",
          content:
            "Compound components allow you to create components that work together to form a cohesive UI. By sharing implicit state via Context API, child components communicate seamlessly without prop drilling.",
          codeSnippet: {
            filename: "Select.tsx",
            code: `const SelectContext = createContext();

export function Select({ children, value, onChange }) {
  return (
    <SelectContext.Provider value={{ value, onChange }}>
      <div className="select-dropdown">{children}</div>
    </SelectContext.Provider>
  );
}`,
            caption: "Example of compound component context provider.",
          },
        },
      ],
    },
    phase2: {
      phaseTag: "Phase 02",
      title: "Context Consumption Exercise",
      description: "Extract context safely using custom hook guards in React.",
      quote: '"Always throw a clear error when a compound child is rendered outside its parent provider."',
      exercises: [
        {
          id: "ex-react-1",
          title: "exercise 01/02",
          filename: "useSelectContext.ts",
          instructions: "Complete the hook to guard against usage outside provider.",
          codeBefore: `export function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error("`,
          placeholder: "Must be used within Select",
          expectedAnswer: "Must be used within Select",
          codeAfter: `");
  }
  return context;
}`,
        },
      ],
    },
    phase3: {
      phaseTag: "Phase 3: React Architecture",
      title: "Pattern Selection Quiz",
      questions: [
        {
          id: "q-r1",
          number: "Question 01",
          questionText: "Which React pattern best solves severe prop-drilling across deep component trees?",
          options: [
            { id: "a", text: "React Context API or custom state hooks", isCorrect: true, feedbackTag: "Correct approach" },
            { id: "b", text: "Cloning elements with React.cloneElement repeatedly", isCorrect: false, feedbackTag: "Causes brittle code" },
            { id: "c", text: "Storing state in global window variables", isCorrect: false, feedbackTag: "Anti-pattern" },
          ],
          explanation: "React Context allows sharing state down the tree without explicitly passing props through every level.",
        },
      ],
    },
    phase4: {
      phaseTag: "Phase 4: Practical Challenge",
      title: "Compound Tabs Challenge",
      scenarioTitle: "Scenario: 'Build an accessible Compound Tabs component'",
      scenarioDescription: "Implement a fully composed <Tabs>, <Tabs.List>, <Tabs.Tab>, and <Tabs.Panel> component suite using React Context.",
      starterCode: `// Implement compound tabs component
import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext();

export function Tabs({ defaultValue, children }) {
  const [activeTab, setActiveTab] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  );
}`,
    },
  },
  {
    id: "docker-containerization",
    numberTag: "03",
    title: "Docker Containerization",
    category: "devops",
    subtitle: "Build lean multi-stage Dockerfiles and master container networking.",
    phase1: {
      phaseTag: "Phase 01",
      title: "Docker Containerization",
      subtitle: "Optimizing container images with multi-stage builds.",
      sections: [
        {
          heading: "Multi-Stage Build Benefits",
          content:
            "Multi-stage builds allow you to use multiple FROM statements in your Dockerfile. You can copy artifacts from one stage to another, leaving behind heavy build dependencies.",
          codeSnippet: {
            filename: "Dockerfile",
            code: `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine AS runner
COPY --from=builder /app/dist /usr/share/nginx/html`,
            caption: "Multi-stage Dockerfile paring image size from 1GB to 25MB.",
          },
        },
      ],
    },
    phase2: {
      phaseTag: "Phase 02",
      title: "Layer Caching Exercise",
      description: "Order Dockerfile commands to maximize layer caching efficiency.",
      quote: '"Copy dependency manifests before copying the rest of your source code."',
      exercises: [
        {
          id: "ex-docker-1",
          title: "exercise 01/01",
          filename: "Dockerfile",
          instructions: "Ensure package files are copied prior to running npm install.",
          codeBefore: `WORKDIR /app
COPY `,
          placeholder: "package*.json ./",
          expectedAnswer: "package*.json ./",
          codeAfter: `
RUN npm install
COPY . .`,
        },
      ],
    },
    phase3: {
      phaseTag: "Phase 3: Container Operations",
      title: "Docker Security & Layers Quiz",
      questions: [
        {
          id: "q-d1",
          number: "Question 01",
          questionText: "Why should you avoid running containers as the 'root' user in production?",
          options: [
            { id: "a", text: "Root users consume twice as much RAM.", isCorrect: false, feedbackTag: "Memory usage is unaffected" },
            { id: "b", text: "If the container is compromised, the attacker gains root privileges on the host kernel.", isCorrect: true, feedbackTag: "Critical security risk" },
            { id: "c", text: "Docker engine prohibits root users from accessing network ports.", isCorrect: false, feedbackTag: "Incorrect statement" },
          ],
          explanation: "Enforcing non-root USER directives limits privilege escalation attacks.",
        },
      ],
    },
    phase4: {
      phaseTag: "Phase 4: Practical Challenge",
      title: "Production Dockerfile Challenge",
      scenarioTitle: "Scenario: 'Write a hardened Multi-Stage Dockerfile for a Node.js API'",
      scenarioDescription: "Construct a Dockerfile that uses Node 20 alpine, creates a non-root app user, and exposes port 3000.",
      starterCode: `# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS production
WORKDIR /app
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
    },
  },
  {
    id: "postgresql-optimization",
    numberTag: "04",
    title: "PostgreSQL Optimization",
    category: "database",
    subtitle: "Query planning, B-Tree indexes, and connection pooling fundamentals.",
    phase1: {
      phaseTag: "Phase 01",
      title: "PostgreSQL Optimization",
      subtitle: "Reading EXPLAIN ANALYZE and avoiding sequential scans on large datasets.",
      sections: [
        {
          heading: "Understanding EXPLAIN ANALYZE",
          content:
            "Before adding indexes blindly, execute EXPLAIN ANALYZE to observe the execution plan, execution cost, and actual runtime of your SQL queries.",
        },
      ],
    },
    phase2: {
      phaseTag: "Phase 02",
      title: "Index Creation Exercise",
      description: "Create a partial index for active user records.",
      quote: '"Partial indexes reduce index size and increase lookup velocity."',
      exercises: [
        {
          id: "ex-pg-1",
          title: "exercise 01/01",
          filename: "schema.sql",
          instructions: "Write the SQL command to create an index filter.",
          codeBefore: `CREATE INDEX idx_active_users ON users(email) WHERE `,
          placeholder: "status = 'active';",
          expectedAnswer: "status = 'active';",
          codeAfter: `-- Only indexes active user rows`,
        },
      ],
    },
    phase3: {
      phaseTag: "Phase 3: Database Indexing",
      title: "Postgres Indexing Quiz",
      questions: [
        {
          id: "q-p1",
          number: "Question 01",
          questionText: "When should you prefer a Composite B-Tree index over multiple single-column indexes?",
          options: [
            { id: "a", text: "When queries regularly filter or order by the exact combination of those columns.", isCorrect: true, feedbackTag: "Optimal query plan" },
            { id: "b", text: "Always, regardless of query patterns.", isCorrect: false, feedbackTag: "Wastes index overhead" },
          ],
          explanation: "Composite indexes speed up multi-column filtering and sorting.",
        },
      ],
    },
    phase4: {
      phaseTag: "Phase 4: Practical Challenge",
      title: "Query Tuning Challenge",
      scenarioTitle: "Scenario: 'Fix a slow SQL query with 1M rows using indexes'",
      scenarioDescription: "Refactor a slow query joining orders and users to use composite indexing and pagination.",
      starterCode: `-- Optimize this slow query:
SELECT u.id, u.email, COUNT(o.id) as total_orders
FROM users u
JOIN orders o ON u.id = o.user_id
WHERE o.status = 'completed' AND o.created_at >= '2026-01-01'
GROUP BY u.id, u.email
ORDER BY total_orders DESC
LIMIT 50;`,
    },
  },
  {
    id: "system-design-fundamentals",
    numberTag: "05",
    title: "System Design Fundamentals",
    category: "architecture",
    subtitle: "Load balancing, distributed caching, and CAP theorem trade-offs.",
    phase1: {
      phaseTag: "Phase 01",
      title: "System Design Fundamentals",
      subtitle: "Designing resilient distributed web applications.",
      sections: [
        {
          heading: "The CAP Theorem",
          content:
            "In a distributed data store, you can choose at most two out of Consistency, Availability, and Partition Tolerance. Because network partitions are inevitable in real networks, system design boils down to CP vs AP trade-offs.",
        },
      ],
    },
    phase2: {
      phaseTag: "Phase 02",
      title: "Cache Strategy Exercise",
      description: "Implement Cache-Aside pattern for high throughput.",
      quote: '"Check Redis first; on cache miss, query DB and populate cache."',
      exercises: [
        {
          id: "ex-sd-1",
          title: "exercise 01/01",
          filename: "cacheAside.ts",
          instructions: "Complete the cache miss branch.",
          codeBefore: `let data = await redis.get(key);
if (!data) {
  data = await db.query(key);
  await redis.set(key, JSON.stringify(data), "EX", `,
          placeholder: "3600",
          expectedAnswer: "3600",
          codeAfter: `);
}`,
        },
      ],
    },
    phase3: {
      phaseTag: "Phase 3: System Architecture",
      title: "Distributed Systems Quiz",
      questions: [
        {
          id: "q-s1",
          number: "Question 01",
          questionText: "Which caching strategy writes data to cache and primary database synchronously in one operation?",
          options: [
            { id: "a", text: "Write-Through", isCorrect: true, feedbackTag: "Ensures strong consistency" },
            { id: "b", text: "Write-Behind (Write-Back)", isCorrect: false, feedbackTag: "Asynchronous write" },
            { id: "c", text: "Cache-Aside", isCorrect: false, feedbackTag: "Lazy loading strategy" },
          ],
          explanation: "Write-Through updates cache and DB together during writes.",
        },
      ],
    },
    phase4: {
      phaseTag: "Phase 4: Practical Challenge",
      title: "URL Shortener Architecture",
      scenarioTitle: "Scenario: 'Design a High-Availability URL Shortener'",
      scenarioDescription: "Design the API routes, base62 encoding algorithm, and Redis caching layer for a scale URL shortener.",
      starterCode: `// URL Shortener service outline
const express = require('express');
const crypto = require('crypto');
const app = express();

function encodeBase62(num) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  while (num > 0) {
    result = chars[num % 62] + result;
    num = Math.floor(num / 62);
  }
  return result || '0';
}`,
    },
  },
  {
    id: "typescript-generics",
    numberTag: "06",
    title: "TypeScript Generics",
    category: "language",
    subtitle: "Type constraints, conditional types, and infer keyword mastery.",
    phase1: {
      phaseTag: "Phase 01",
      title: "TypeScript Generics",
      subtitle: "Unlocking advanced type safety and generic constraints.",
      sections: [
        {
          heading: "Generic Constraints",
          content:
            "Constraints allow you to limit the types that can be passed to a generic type parameter using the extends keyword.",
        },
      ],
    },
    phase2: {
      phaseTag: "Phase 02",
      title: "Extends Constraint Exercise",
      description: "Constrain generic T to objects containing an id property.",
      quote: '"Use T extends { id: string } to guarantee required fields in generic functions."',
      exercises: [
        {
          id: "ex-ts-1",
          title: "exercise 01/01",
          filename: "genericGuard.ts",
          instructions: "Add type constraint to generic parameter.",
          codeBefore: `function getEntityId<T extends `,
          placeholder: "{ id: string }",
          expectedAnswer: "{ id: string }",
          codeAfter: `>(item: T): string {
  return item.id;
}`,
        },
      ],
    },
    phase3: {
      phaseTag: "Phase 3: Advanced Types",
      title: "TypeScript Quiz",
      questions: [
        {
          id: "q-t1",
          number: "Question 01",
          questionText: "What does the infer keyword do inside a conditional type in TypeScript?",
          options: [
            { id: "a", text: "It declares a type variable to be extracted within the true branch.", isCorrect: true, feedbackTag: "Exact definition" },
            { id: "b", text: "It converts an interface to a type alias automatically.", isCorrect: false, feedbackTag: "Incorrect statement" },
          ],
          explanation: "The infer keyword allows type inference inside conditional types.",
        },
      ],
    },
    phase4: {
      phaseTag: "Phase 4: Practical Challenge",
      title: "Type Utility Challenge",
      scenarioTitle: "Scenario: 'Build a custom DeepReadonly<T> type utility'",
      scenarioDescription: "Create a recursive generic type DeepReadonly<T> that makes all properties and nested objects immutable.",
      starterCode: `type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};`,
    },
  },
];
