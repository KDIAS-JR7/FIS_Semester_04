- Flat File Model
Data is stored in a single table or file
-  Database Model
Data is organized in a structured format using tables, relationships, and schemas

# The Flat File Approach
- Data files without any relationships with other files
- End users own and manage their data.
- Data files are structured and formatted uniquely for each owner
![[flatdb.png]]

- Since multiple users can own copies of the same dataset, redundancy is prevelant.
## Significant Problems:
1. Data Storage: - Increased storage requirements 
2. Data Updating: Challenges with updating multiple instances of the same data
3. Currently of Information: Difficult to maintain up-to-date information
4. Task Data Dependency: Affects data management

# The Database Approach
## Database Management System (DBMS):
• Controls access to data resources
• Programs to manage user authorization and data access

## Benefits of DBMS
-  Eliminates Data Storage Problem trough Centralization
- Eliminates Data Update Problem: single source of truth
- Eliminates Concurrency Problem: Manage Simultaneous data access
- Eliminates Task Data Dependency Problem:
![[dbms.png]]

- Each user recieves a separate user view, while the system itself is one monolithic database.
## Key elements of database environment
1. DBMS 
	- Data Definition Language(DDL) and Database Views
2. Users 
	- Formal Access: Application Interfaces
	- Informal Access: Query Language
3. DB administrator
4. Physical Database
	- Data structures
	- Data organization
	- Data access methods
5. DBMS models
	 - Hierarchical model
	 - Network model
	 - Relational Model

![[dbcomp.png]]

# Databases in a Distributed Environment
1. Centralized Databases: Data stored in a single location
2. Distributed Databases: 
	1. Partitioned Databases
		Data split in multiple locations
	2. Replicated Databases
		Copies of data in multiple locations
3. Concurrency Control:
	Manages simultaneous access to data to ensure consistency

# Controlling and Auditing DBMS 
## Access Controls:
-  Prevent unauthorized access, retrieval, corruption, or destruction of data
### Flat Files:
-  Users control their own data
-  Files are closed and physically secured when not in users
### Database Environment:
- Open Access: Databases remain online and accessible at all times
- Access Control Risks:
	-  corruption
	- theft
	- misuse 
	- destruction of data
###  control features
• User Views
• Database Authorization Table
• User-Defined Procedures
• Data Encryption
• Biometric Devices
• Interface Controls
### Audit Objective:
 Verify that database access authority and privileges align with users' legitimate needs
### Audit Procedures
#### 1.  Responsibility for Authority Tables & Subschemas:
- Ensure DBAs manage authority tables and user views
- Company Policy & Job Descriptions - Review documents specifying technical responsibilities
- Programmer Authority Tables - Check access privileges for DDL commands
- Interviews - Conduct with programmers and DBAs
#### 2. Appropriate Access Authority:
- Sample and match user privileges with Job descriptions
#### 3. Biometric Controls:
- Assess the cost-benefit ratio for biometric controls 
#### 4.  Inference Controls:
- Check for query controls to prevent unauthorized data access via inference
-  Simulate access attempts to retrieve unauthorized data
#### 5.  Encryption Controls:
-  Ensure sensitive data (e.g. , passwords) is properly encrypted
- Method : Print encrypted data to hard copy
## Backup Controls:
- Ensure data recovery in case of loss 
### Key Elements to Review:
• Backup Procedures - Verify regular and reliable backup schedules
• Backup Storage - Check that backups are stored securely and off-site if necessary
• Data Restoration - Test the ability to restore data from backups
• Backup Documentation - Review documentation for backup processes and schedules
