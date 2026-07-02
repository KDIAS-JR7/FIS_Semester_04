## Core Components 🏗️
### 1. Nodes 🖥️

A **node** represents a computational resource. In a diagram, it is drawn as a **3D cube**. Nodes can be nested inside one another and generally fall into two categories:

1.  **Device Node**:
	- Physical hardware, such as a smartphone, a bare-metal server, or a router. 
	- They're marked with the `«device»` stereotype: 

>[!note]
>- Servers, workstations, mobile devices, embedded systems 
>- Any physical computing resource that can execute software 
>- Examples: `«server»` Web Server, `«mobile»` iPhone, `«pc»` Developer Workstation

2.  **Execution Environment Node (EEN)**: 
	 - Software-based hosting environments that run inside a device, such as an operating system, a Java Virtual Machine (JVM), or a Docker container web server.
	- They're marked with the `«executionEnvironment»` stereotype:

>[!note]
>- Operating systems (Linux, Windows)
>- Runtime platforms (JVM, .NET Runtime, Node.js)
>- Containerization platforms (Docker, Kubernetes)
>- Application servers (Tomcat, nginx)

![[Node.png]]

### 2. Artifacts 📄

An **artifact** represents the actual physical software files that get deployed onto the nodes. ==This includes things like compiled executables (`.exe`), archive files (`.war`, `.jar`), database scripts, or configuration files.== They are drawn as rectangles with the keyword `«artifact»` or a document icon.

>[!note]
Common artifact types include:
>- `«executable»` - Runnable programs (app.jar, server.exe, main.py)
>- `«library»` - Shared libraries (commons-lang.jar, libssl.so, react.dll)
>- `«file»` - Configuration or data files (config.yaml, application.properties)
>- `«script»` - Executable scripts (deploy.sh, Dockerfile, setup.py)
>- `«document»` - Documentation files (api-spec.pdf, README.md)
>- `«source»` - Source code files (Main.java, app.ts)


![[Artifact.png]]
### 3. Communication Paths ⚡

These are lines connecting nodes that show how they talk to one another. They are usually labeled with the specific network protocol or interface being used (e.g., `HTTP/HTTPS`, `TCP/IP`, or `JDBC`).

>[!note]
>- **Protocol information** - Using stereotypes like `«HTTP»`, `«HTTPS»`, `«TCP»`, `«gRPC»`, `«AMQP»`
>- **Port numbers** - Showing which ports are used for communication
>- **Connection names** - Descriptive labels for the communication channel
>- **Multiplicity** - Numbers indicating how many connections exist
### Example:
Imagine you have a Java web application running inside a Tomcat server, and that Tomcat server is running on a physical Linux machine.

Based on the components we just covered, how would you classify the **Tomcat server**? Would it be a **Device Node**, an **Execution Environment Node**, or an **Artifact**?
> Answer: Execution Environment Node 

#### Nesting
To map this out visually in a deployment diagram, we use **nesting** to show the relationships between these components.

Imagine drawing this out:

1. You would draw a large 3D cube for the physical Linux server (**Device Node**).
2. Inside that cube, you would draw a smaller 3D cube for the Tomcat server (**Execution Environment Node**).
3. Inside the Tomcat cube, you would place the Java web application file (**Artifact**).

### Nodes, Artifacts and Communication Paths

| **Side**        | **Device Node (Hardware)** | **Execution Environment Node (Software Host)** | **Artifact (File)**          |
| --------------- | -------------------------- | ---------------------------------------------- | ---------------------------- |
| **Client Side** | User's Laptop/Phone 📱     | Web Browser 🌐                                 | Frontend App Files 📄        |
| **Server Side** | Linux Server 🖥️           | Tomcat Web Server ⚙️                           | Backend Java App (`.war`) 📦 |
## Example
![[deployment-diagram-overview-specification.png]]
### Walking Through the Example 🗺️

If we look closely at how the diagram is structured, we can see two distinct physical server setups interacting over a network:

1. **The Application Server (Left Node)**
    
    - **Device**: A physical machine named `«device» Sun Fire X4150 Server`.
    - **Nested Environments**: Inside the hardware, it runs `«JSP server» Tomcat 7`, which further wraps a `«executionEnvironment» Catalina Servlet Container`.
    - **Deployed Artifacts**: Deep inside this nesting sits the actual executable software application files, such as `book_club_app.war` and `user_services.jar`.
        
2. **The Database Server (Right Node)**
    
    - **Device**: A physical machine named `«device» Sun SPARC Server`.
    - **Execution Environment**: It runs an `Oracle 10g` database system.
    - **Artifacts**: The specific database schemas (`Users`, `Orders`, `Inventory`) are deployed inside it.
        
3. **The Communication Link (Middle Line)**
    
    - A solid line connects the Application Server device to the Database Server device.
    - It is explicitly labeled with the network protocol `«protocol» TCP/IP`, indicating exactly how data travels between the two machines.
### Manifests
A **manifest** in UML is an explicit relationship that shows which physical software components or artifacts are actual, concrete implementations of more abstract system elements (like components or classes).

In the diagram, you see dashed arrows labeled `«manifest»` pointing from the artifacts (the flat rectangles) to other components.

Here is what that means in practice:

- **The Abstract Layer**: You design a component called `OnlineOrders` that describes how ordering works conceptually.
- **The Concrete Layer**: You compile your code into a physical file called `book_club_app.war`.    
- **The Manifest Relationship**: The `«manifest»` arrow states that the `book_club_app.war` file is the physical package that actually contains and executes the `OnlineOrders` functionality.

## Specification-level diagrams and Instance level diagrams
In UML deployment diagrams, the difference between a **specification-level** diagram and an **instance-level** diagram comes down to whether you are looking at a general blueprint or a specific, real-world setup.

Here is how they differ:
### 1. Specification-Level Diagrams (The Blueprint) 📝

This level is abstract. It shows the general types of nodes and how they connect, without naming specific machines.

- **Node Labels**: Generic names using a type, like `userDB: DatabaseServer` or just `:WebServer`.
- **Use Case**: Great for standard documentation, system architecture designs, and showing the overall plan before deployment.
- Our previous example was a specification level diagram. 
- You can tell because it uses generic descriptors like `:Tomcat 7` or `Sun Fire X4150 Server` to show the _types_ of hardware and software required. It acts as a general blueprint rather than pointing to a specific, unique machine in a live data center (like `production-server-03`).
### 2. Instance-Level Diagrams (The Actual Setup) 🏢

This level is concrete. It shows the actual, specific deployment of real hardware and software instances in a live environment.

- **Node Labels**: Specific, underlined names that pinpoint a unique instance, like `<u>production-db-01: Oracle12c</u>` or `<u>staging-web-server-us-east</u>`.
- **Use Case**: Excellent for troubleshooting live network issues, mapping out a specific cluster, or documenting a precise deployment state for system administrators.
- Given below is an Instance-Level diagram of the previous example.
![[deployment-diagram-overview-instance.png]]

In the example, web application is deployed to the application server **wsrv-01** and several database schemas - to the database server **dbsrv-14**. In other words; to a specific instance. 

## **Use Cases of Deployment Diagrams**

The use cases of deployment diagrams are:

- Deployment diagrams help plan how software systems will be set up on different devices.
- They help design the hardware needed to support the software. By showing which software parts go where, they help decide what devices and networks are needed.
- Deployment diagrams make sure each part of the software has enough resources, like memory or processing power, to run well.
- They show how different parts of the software depend on each other and on the hardware.
- By seeing how everything is set up, teams can find ways to make the software run faster and smoother