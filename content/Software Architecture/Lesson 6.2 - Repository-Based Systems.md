#### A. Core Concept & Analogy

A **Repository-based system** features a central data store (the repository) that represents the current state of the system, surrounded by a collection of independent components that operate on it.

- **Analogy:** Think of a massive chalkboard in a classroom 📋. Multiple students (components) come up to read what is written on it, solve problems, and write new information back onto the same board for everyone else to see.
    

#### B. Anatomy

- **Components:** A central data structure (the repository) and a set of independent software modules.

>[!note]
>- **Central data** is the component used to store and serve data across all components that connect to it. 
>- **Data accessors** are the components that connect to the central data component. The data accessors make queries and transactions against the information stored in the database.

- **Connectors:** Database queries, direct memory access, or API calls between the modules and the central store.
---
##### Databases
- Central data is often stored in a database. Databases ensure several data qualities, which are important to data-centric architectures. These are:
	- **Data integrity**. A database ensures that data is accurate and consistent over its lifespan.
	- **Data persistence**. A database ensures that data will live on after a process has been terminated—databases can save data from any number of components.

- In data-centric architectural design, the central data is passive. Central data is primarily concerned with storing and serving information, not with heavy data processing or large amounts of business logic.

- **Data accessors** are any component that connects to a database, which is characterized by its abilities to:
	- Share a set of data, while being able to operate independently.
	- Communicate with the database through database queries and transactions. Data accessors do not need to interact directly with each other and therefore do not need to know about each other.
	- Query the database to obtain shared system information. This is used to get data in order to perform computations.
	- Save the new state of the system back into the database using transactions. Data is stored back into the database once the data accessor has finished its processing.
	
- A data accessor contains all the business rules required to perform its functions. This means that this software architecture enables you to separate concerns into different, specialized data accessors.
---
#### C. Design Example

A **Database-centric system** like an airline reservation system. The central SQL database stores all seat availability. Separate independent systems (the mobile app booking tool, the customer support portal, and the automated check-in service) all read from and write to this single database.

#### D. Pros & Cons

| **Advantages 👍**                                                                                                                                                                                         | **Disadvantages 👎**                                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Data Integrity:** A single source of truth prevents data duplication.                                                                                                                                   | **Single Point of Failure:** If the central repository crashes, the entire system stops working.                                       |
| **Easy to Add Components:** You can plug in a new tool to read the data without changing the existing tools.                                                                                              | **Data Evolution Bottleneck:** Changing the schema or structure of the database requires updating every single component that uses it. |
| **Reduced overhead:** for data transfer between data accessor, as data accessors do not need to be concerned with talking to one another— the database communicates for them,                             | **Concurrency Conflicts:** High risk of data conflicts when multiple components try to modify the same record simultaneously.          |
| **Centralized management:** Central data components usually “live” on a separate server machine with sufficient disk storage dedicated to the database, which allow for easier management of information. |                                                                                                                                        |
