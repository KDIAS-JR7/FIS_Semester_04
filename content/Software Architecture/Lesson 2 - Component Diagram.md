>A Component-Based Diagram is a [Unified Modeling Language](https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/) [(UML)](https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/) [](https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/)structural diagram used to represent the organization of a system into modular components and their relationships. It helps visualize how different parts of a system interact and work together to form the overall architecture.


## Components

Component-Based Diagrams in UML comprise several key elements, each serving a distinct role in illustrating the system’s architecture. Here are the main components and their roles:

### **1. Component**

Represent modular parts of the system that encapsulate functionalities. Components can be software classes, collections of classes, or subsystems.

- **Symbol:** Rectangles with the component stereotype («component»).
- **Function:** Define and encapsulate functionality, ensuring modularity and reusability.
![[component.png]]

### **2. Interfaces**

Specify a set of operations that a component offers or requires, serving as a contract between the component and its environment.

- **Symbol:** Circles (lollipops) for provided interfaces and half-circles (sockets) for required interfaces.
- **Function:** Define how components communicate with each other, ensuring that components can be developed and maintained independently.
![[interfaces.png]]

#### Lollipops and sockets 
**In UML 2, you have the following symbols:**

Lollipop: A small circle connected to a line: `o----`

Socket: An open ring with a line: `---(`

Lollipops and sockets are used in UML to give a big-picture view of how different parts of your system connect and work together without diving into too much detail. They’re mostly used in component diagrams, where a component represents a module or subsystem that functions independently but can interface with the rest of the system.

**Push vs Pull in UML Diagrams**

In UML, lollipops (provided interfaces) and sockets (required interfaces) can be used in both pull and push interaction models:

**Pull (Required Interface):**

- In this model, a component with a socket requests a service from another component. The socket represents the component’s dependency on something external to perform its functions.
- The lollipop represents the provider of that service. The provider component exposes a lollipop, signifying that it offers a service or function that other components can consume.
- Example: A website requires an authentication service to verify user credentials. The website (component with a socket) pulls the authentication service from the authentication provider (component with a lollipop).

**Push (Provided Interface):**

- In this model, a component with a lollipop offers a service or function to other components that may need it.
- A component with a socket can “subscribe” or accept the offered services to perform its job.
- Example: An email notification service offers its functionality (lollipop) to a subscription service (socket) that requires notifications to be sent when certain conditions are met. The service is “pushed” to the subscriber when an event occurs.
### **3. Relationships**

Relationships represent the connections and dependencies between components and interfaces, showing how different parts of the system interact.

- **Dependency (Dashed Arrow):** Indicates that one component relies on another component or interface to perform its functionality.
- **Association & Assembly Connector:** A solid line shows a direct relationship between components, while an assembly connector links a required interface of one component to a provided interface of another.

**Function:** Helps visualize communication paths, dependencies, and interactions between components within the system architecture.

![[rlationships.png]]
### **4. Ports**

**Role:** Represent specific interaction points on the boundary of a component where interfaces are provided or required.

- **Symbol:** Small squares on the component boundary.
- **Function:** Allow for more precise specification of interaction points, facilitating detailed design and implementation.
![[ports.png]]
### **5. Artifacts**

Represent physical files or data that are deployed on nodes.

- **Symbol:** Rectangles with the artifact stereotype («artifact»).
- **Function:** Show how software artifacts, like executables or data files, relate to the components.
![[artifacts.png]]
### **6. Nodes**

Represent physical or virtual execution environments where components are deployed.

- **Symbol:** 3D boxes.
- **Function:** Provide context for deployment, showing where components reside and execute within the system’s infrastructure.
![[nodes.png]]

## Example of Component Based Diagram

This component diagram represents an **Online Store** system, breaking it down into various functional components and showing how they interact. Here’s a breakdown of each part:
![[component-based-diagram-example.png]]
### 1. OnlineStore Component

Represents the main system and encapsulates the core functionality of the online store. It contains the Order, Customer, and Product components.

### 2. Order Component

Handles order-related operations within the OnlineStore system.

- Connected to the Product component to access product information for orders.
- Connected to the Customer component to associate orders with customers.
- Uses delegate connectors (<>) to route certain internal operations to other components or systems.

### 3. Customer Component

Manages customer data and customer-related activities.

- Connected to the Order component for processing and managing customer orders.
- Linked to the Account component through a delegate connection, allowing access to account-related information from an external system.

### 4. Product Component

Manages product information and product-related operations.

- Connected to the Order component so orders can reference and use available products.

### 5. Account Component

Represents an external component located outside the OnlineStore boundary.

- Connected to the Customer component through a delegate relationship.
- Handles account-related functions that are delegated from the OnlineStore system.