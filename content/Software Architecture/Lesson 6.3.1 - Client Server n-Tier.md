
- n-Tier or multitier architectures are related to layered architectures. Tiers refer to components that are typically on different physical machines.
- The number of tiers in an n-Tier architecture can vary, although three-tier and four-tier architectures are common. The relationship between two adjacent tiers in an n-Tier architecture is often a client/server relationship.
- In a client/server relationship, one program (the server) provides services such as storing information in a database or performing computation tasks upon request from another program (the client). This communication is known as the request-response.

![[clientServern.png]]
## 1. Anatomy

- **Components:** * **Client:** The front-end application (e.g., a mobile app or web browser) that requests services.
    
    - **Server / Application Tier:** One or more middle-layer servers that process business logic.
        
    - **Data Tier:** The backend database or storage system.
        
- **Connectors:** Network protocols (like HTTP, HTTPS, or RPC) that allow communication across different physical machines.
    
## 2. Synchronous and Asynchronous messages
Request-response relationships can be synchronous or asynchronous.
### a. Synchronous 
- A synchronous request-response relationship is one where the client sends a request, then awaits the server’s response before continuing execution.
- In UML, synchronous messages are `depicted with a closed arrowhead.`
- Servers do not always respond quickly, so a synchronous message may cause the client user interface to freeze while waiting for a response.
### b. Asynchronous
- An asynchronous request-response relationship is one where the client sends a request, but control returns right away, so it can continue its processing on another need.
- None of this processing can depend on the response from the server. Once the server has completed the request, a message is sent to the client, which will have a handler to process the response.
- In UML, an asynchronous message is `depicted with a line-arrowhead.` n-Tier architecture can take on different numbers of tiers, based on separation of concerns. Additional tiers can be added to the system for specific purposes.

![[syncAsync.png]]


>[!note]
>- You could also build a three-tier architecture, where a tier is inserted between the database and end users. This tier is often referred to as a middle layer, a business layer, or an application layer—its name depends on its main responsibility.
>- The middle layer will be a client of the database, and a server for the client application software on the end users’ devices.
## 3. Design Example

Think of a modern online banking system:

1. **Client Tier (1st Tier):** The banking app on your phone. It only handles rendering the user interface.
    
2. **Application Tier (2nd Tier):** A cloud server that processes transactions, verifies user identity, and applies banking rules.
    
3. **Data Tier (3rd Tier):** A secured database cluster that records the final balances.

![[clientServer3.png]]

## 3. Pros & Cons

|**Advantages 👍**|**Disadvantages 👎**|
|---|---|
|**Scalability:** You can add more application servers to handle high traffic without changing the database or the client app.|**Network Dependency:** If the network goes down or becomes slow, the entire system suffers from latency or stops working.|
|**Centralized Control:** Security policies, business rules, and data access are managed in one central place (the server).|**Increased Complexity:** Managing deployment, load balancing, and communication across multiple network tiers is complex.|