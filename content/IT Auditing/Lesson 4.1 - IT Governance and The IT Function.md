The organization of the IT function has implications for the nature and effectiveness of internal controls, which, in turn, has implications for the audit
## A. Centralized Data Processing
- All data processing is performed by one or more large computers housed at a central site that serves users throughout the organization
![[centralized.png]]

###  **primary service areas:**
	- Database administration
	- Data processing 
		-  Data conversion
		- Computer operations
		-  Data library
	- Systems development and maintenance

### Segregation of Incompatible IT Functions 
#### 1. Separating Systems Development from Computer Operations
- Systems development and maintenance professionals should create systems for users, and should have no involvement in entering data, or running applications (ex.- computer operations)
-  Operations staff should run these systems and have no involvement in their design
>[!warning]
>These functions are inherently incompatible, and consolidating them invites errors and fraud
#### 2. Separating Database Administration from Other Functions
- The DBA function is responsible for a number of critical tasks:
	- database security( including creating the database schema and user views)
	- assigning database access authority to users
	- monitoring database usage
	-  planning for future expansion

>[!warning] 
> Delegating these responsibilities to others who perform incompatible tasks threatens database integrity

#### 3. Separating New Systems Development from Maintenance
- Some companies organize their in-house systems development function into two groups: 
	1. systems analysis 
	works with the users to produce detailed designs of the new systems
	2. programming
	codes the programs according to these design specifications

- Under this approach, the programmer who codes the original programs also maintains the system during the maintenance phase of the systems development life cycle
>[!warning]
>Although a common arrangement, this approach is associated with two types of control problems,
>- Inadequate documentation
>- Program fraud
## B. Decentralized Data Processing(DPP)
-  DDP is quite broad, touching upon such related topics as end-user computing, commercial software, networking, and office automation
- DDP involves reorganizing the central IT function into small IT units that are placed under the control of end users
- The IT units may be distributed according to business function, geographic location, or both
### Approach A
A variant of the centralized model; but  that terminals / microcomputers are distributed to end users for handling
input and output
Eliminates the need for the centralized data conversion groups, since the
user now performs this tasks
>[!note]
>However; 
>	- Systems development
>	- computer operations
>	- Database administration 
> remain centralized

![[decentralA.png]]

### Approach B
Distributes all computer services to the end users,  and  operate as standalone units
Completely eliminates the Central IT function
![[distb.png]]
#### Risks associated with DDP
1. The inefficient use of resources
2. The destruction of audit trails
3. Inadequate segregation of duties
4. Increased potential for programming errors and systems failures
5. The lack of standards
##### 1.The inefficient use of resources
1. End-users mismanaging organizational IT resources
2. Increase the risk of `operational inefficiencies` due to `redundant tasks` being performed within the end-user committee
3. Incompatible hardware and software among end-user functions
##### 2.The destruction of audit trails
- the audit trail consists of a set of digital transaction files and master files that reside in part or entirely on end-user computers
- If an end user deletes these files, the audit trail gets destroyed in the process 
- If an end user entered incorrect data, the audit trail gets corrupted.
##### 3. Inadequate segregation of duties
- Within a single unit, the same person may write application programs, perform program maintenance, enter transaction data into the computer, and operate the computer equipment
- Therefore, Achieving an adequate segregation of duties may not be possible in some distributed environments

### Advantages of DDP
- Cost reductions
- Improved cost control
- Improved user satisfaction
- Backup
##  An audit trail...
-  provides the linkage between a company’s financial activities (transactions) and the financial statements that report on those activities
- Auditors use the audit trail to trace selected financial transactions from the source documents that captured the events, through the journals, subsidiary ledgers, and general ledger accounts that recorded the events, and ultimately to the financial statement themselves

