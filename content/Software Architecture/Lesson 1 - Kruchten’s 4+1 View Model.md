## Software architecture 
>The software architecture of a system is the set of structures needed to reason about the system, which comprise software elements, relations among them, and properties of both

### Stakeholders?
>Stakeholders are the people who have an interest in the software at hand. They either use the system or benefit from it in some way.
>EX: Software Developers, Project Managers, Clients, End users

## Kruchten’s 4+1 View Model
![[4-1-view-model-of-architecture-l.png]]

The 4+1 view model organizes a description of a software architecture using five concurrent views, each of which addresses a specific set of concerns.

### 1. **Logical view** 
- Addresses functionality that the system provides to end-users. `(Functional requirements) Class or Component diagram is used.`
### 2.**Process view** 
 - Focuses on the system’s runtime behavior addressing performance, availability, concurrency, and fault-tolerance. (Non-functional requirements) `Sequence or Activity diagram is used.`
### 3. **Development view** 
 - Illustrates the system from a developer’s perspective and is concerned with software management. `Component or Package diagram is used.`
### 4. **Physical view**  
- Describes the mapping of the software onto the hardware and the physical connections between components. `Deployment diagram is used.`
### 5. **Scenarios**
- Describe the behavior of the system as seen by its end-users. Ties the 4 views together used to illustrate and validate requirements. Created first. `Use case diagram is used.`
- For each scenario, there is a script that describes the sequence of interactions between objects and processes.
- This involves the key objects defined in the logical view, the processes described in the process view, the hierarchy identified in the development view, and the different nodes specified in the physical view. 
- Scenarios relate these elements to provide a complete picture.

