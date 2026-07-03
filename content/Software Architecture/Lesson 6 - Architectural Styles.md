## Introduction to Software Architectural Styles

### 1. What is an Architectural Style?

An **architectural style** is a family of systems defined by a pattern of structural organization. It provides a blueprint for how software components interact and manage data, offering reusable solutions to common design challenges.

### 2. The Core Building Blocks: Components and Connectors 🧱

Every architectural style is defined by two fundamental elements:

- **Components:** The computational units or data stores that perform work. (Examples: a database, a client UI, a processing filter).
    
- **Connectors:** The mechanisms that enable communication and coordination between components. (Examples: a function call, a network protocol, a database query).

| **Architectural Style**                                                   | **Core Concept**                                                                              | **Real-World Example**                                            |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| **1. Language-based** 🔤 [[Lesson 6.1 - Language-based]]                  | Built closely around the structures of a specific programming paradigm (like objects in OOP). | Java applications using strict class hierarchies.                 |
| **2. Repository-based** 🗄️ [[Lesson 6.2 - Repository-Based Systems]]     | A central data store accessed by independent computing components.                            | SQL Databases or Git version control systems.                     |
| **3. Layered systems** 🥞 [[Lesson 6.3 - Layered Systems]]                | Organized hierarchically; each layer provides services to the layer above it.                 | The OSI model of networking or standard Web APIs.                 |
| **4. Interpreter-based** 🕹️[[Lesson 6.4 - Interpreter-Based Systems]]    | A virtual machine executes a pseudo-program or instructions line-by-line.                     | The Java Virtual Machine (JVM) or game engines parsing scripts.   |
| **5. Dataflow systems** 🌊[[Lesson 6.5 - Dataflow systems]]               | Data moves through a series of pipeline stages that transform it along the way.               | Video rendering software or UNIX pipes (`cat file \| grep word`). |
| **6. Implicit invocation** 🔔[[Lesson 6.6 - Implicit Invocation Systems]] | Components interact by broadcasting events rather than calling each other directly.           | Push notifications or UI buttons triggering event listeners.      |
| **7. Process control** 🎛️[[Lesson 6.7 - Process Control Systems]]        | A feedback loop continuously adjusts variables to maintain a specific state.                  | An cruise control system in a car or a thermostat app.            |
