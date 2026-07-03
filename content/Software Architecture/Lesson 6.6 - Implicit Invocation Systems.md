#### A. Core Concept & Analogy

An **Implicit Invocation system** (often called **Event-Driven** or **Publish-Subscribe** architecture) relies on actors broadcasting events rather than calling specific destinations directly. Other components register interest in specific events and react when they occur.

- **Analogy:** Think of a radio station 📻. The station broadcasts a signal into the air. They do not know or care exactly how many people are listening; the listeners just tune their radios to that specific frequency to receive the music.
    

#### B. Anatomy

- **Components:** 
1. **Publishers:** Components that announce an event has occurred.
2. **Subscribers:** Components that register to listen for specific events. 
3. **Event Broker:** The central hub that receives broadcasts and routes them to the correct listeners.
    
- **Connectors:** Event registrations and asynchronous broadcasts.
##### Event Bus 
- communication between functions is mediated by an event bus.
- An event bus is the connector between all event generators and consumers in the system.


![[ImplicitInvocation.png]]

#### C. Design Example

An **E-commerce Checkout System**. When a customer clicks "Buy," the Order Component broadcasts an event: `OrderPlaced`.

- The **Inventory Component** hears it and updates stock levels.
    
- The **Shipping Component** hears it and generates a tracking label.
    
- The **Notification Component** hears it and emails the customer receipt.
    

#### D. Pros & Cons

| **Advantages 👍**                                                                                                                      | **Disadvantages 👎**                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Extreme Decoupling:** Publishers have no dependency on subscribers. You can add new listeners without changing the publisher's code. | **No Execution Guarantee:** The publisher does not know if any component actually received or processed the event.                      |
| **High Scalability:** Ideal for massive distributed systems where components need to operate independently.                            | **Complex Debugging:** It can be very difficult to trace the sequence of events when a bug occurs because the control flow is implicit. |