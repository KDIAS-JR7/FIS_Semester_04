## A. Core Concept & Analogy

A **Layered system** organizes components hierarchically into distinct tiers. Each layer provides services to the layer above it and consumes services from the layer directly below it.

- **Analogy:** Think of sending a letter via a shipping company 📦. You drop it in a mailbox (Presentation). The local post office sorts it (Logistics). The cargo plane flies it to another city (Transport). You cannot skip a step; the letter must pass through every layer sequentially.

- Layering allows for applying “separation of concerns” into each of the layers.

## B. Anatomy

- **Components:** Highly cohesive groups of code or services organized into distinct horizontal tiers.
    
- **Connectors:** Protocols, API calls, or function invocations that are strictly restricted to adjacent layers.
![[layeredSys.png]]

## C. Design Example
- Many layered systems are split into “presentation,” “logic,” and “data” layers

A standard **3-Tier Web Application**:

1. **Presentation Layer (Top):** Displays the web page to the user.
    
2. **Business Logic Layer (Middle):** Evaluates rules (e.g., checking if an item is in stock).
    
3. **Data Access Layer (Bottom):** Executes the actual database queries.
    
- An operating system for a computer and the OSI model are other common examples of a layered system.
>[!note]
>- In an OS, Application cannot directly communicate with the Kernel. They do so through the  System/Applications library middle layer. 
>- In the OSI model, TCP and UDP in the Transport layer can communicate directly with IP in the Network layer below and the Session layer above, but cannot interface directly with the Data link layer below the Network layer.

>[!note]
>Designs will be more loosely coupled, as layered architecture follows **the principle of least knowledge.**

## D. Pros & Cons

| **Advantages 👍**                                                                                         | **Disadvantages 👎**                                                                                        |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Decoupling:** You can modify or replace a single layer independently if the interface remains the same. | **Performance Overhead:** Data must travel through multiple layers, which can slow down execution.          |
| **Security:** Lower layers are protected from direct exposure to public-facing layers.                    | **Cascading Changes:** Adding a new feature often requires modifying every single layer from top to bottom. |
| **Sandboxing:** Different layers can be run at different levels of authorization or privilege.            |                                                                                                             |
>[!note]
> If only a small amount of communication is passed through, then a layered system may be a good choice.

## Relaxed Layering; A Notch in the layer…
This is also known as layer skipping. Relaxed layering means that layers are allowed to call layers deeper than the layer directly below them. For example, a view in the Presentation layer can bind a text box to a property of a business class from the Domain layer.

![[relaxed layers.png]]
- In this example, the're a notch in the layers, allowing Students, Teachers and Principal to directly communicate with each other, without having to go through the layer hierarchy. 

## The Sinkhole Anti-Pattern
The **architecture sinkhole anti-pattern** is a classic trap in layered systems. It happens when a request passes straight through multiple layers of the architecture with little to no business logic or processing performed inside those layers. 🕳️

### The Passthrough Problem 🔄

Imagine a simple request to view a user profile:

1. The **Presentation Layer** calls the **Business Layer**.
    
2. The **Business Layer** performs no validation or logic and immediately calls the **Data Layer**.
    
3. The **Data Layer** fetches the data and sends it right back up unchanged.
    

In this scenario, the middle layers act as mere "passthroughs." This adds development complexity and runtime latency without adding any real value to that specific request.

### How Much is Too Much? 📊

It is normal for _some_ requests to be simple passthroughs, but it becomes an anti-pattern when it dominates the system.

| **Passthrough Rate** | **Status**                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| **0% – 20%**         | **Normal:** Expected for basic database reads (CRUD operations).                               |
| **50% or higher**    | **Sinkhole Warning:** The architecture is losing its efficiency; layers might be too granular. |
### Solution - Open layers
- The only way this can be solved is by making the optional layer an `open layer`. 
- This means that if the optional layer adds any value to the request being sent, then the request goes through it. If not, then it will simply bypass this layer and go to the relevant layer after. 
- This can be seen in the diagram below where the request bypasses the service layer and moves through from the business layer to the persistence layer.

![[sinholeSolution.png]]

>[!note]
>- However by having open layers, we take away the benefits of having isolated layers. 
>- If we wanted to swap out the persistence layer, we would have to consider the open service layer as well as the business layer. 
>- Both these layers are now coupled to the persistence layer.
>- Thus while it is very easy to add open layers to a system, it should not be allowed to happen. We must try to solve problems without compromising the architecture.
