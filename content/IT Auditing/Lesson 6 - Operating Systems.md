# Operating system objectives
**1. Translation of high-level languages** -High level (example: C) to Machine code 
**2. Resource allocation** - Among users/work groups /applications
**3. Task management** -  Job scheduling and multiprogramming

# Five Fundamental Control Objectives of the OS
1. **Protection from Users**: Prevents user applications from gaining control or damaging the OS.
2. **Protection of Users from Each Other**: Ensures that one user cannot access, destroy, or corrupt another user’s data or programs.
3. **Protection of Users from Themselves**: Prevents different modules within a user’s application from interfering with each other.
4. **Self-Protection of the Operating System**: Safeguards individual OS modules from being destroyed or corrupted by other modules.
5.  **Protection from the Environment**: Controlled shut-downs during power failures and disasters.

# Operating System Security
Policies, procedures, and controls that define who can access the OS, which resources (e.g., programs,
printers) they can use, and what actions they are permitted to take.
## Key Security Components in Secure Operating Systems 
- **Log On Procedure:** The process users follow to authenticate themselves and gain access to the system.
- **Access Token:** A security credential used to identify the user and define their privileges.
- **Access Control List (ACL):** A list that specifies which users or system processes can access a resource and what operations they can perform.
- **Discretionary Access Privileges:** Allows users to control access to the resources they own or manage.

# Operating System Controls & Audit Tests
## Importance of OS Integrity
If the integrity of the operating system is compromised, controls within individual accounting applications, especially those affecting financial reporting, may also be compromised.

##  Areas to preserve operating system integrity:
a) Access privileges
b) Password control
c) Virus control
d) Audit trail control

### a) Access privileges
#### Scope : 
- privileges determine access to directories, files, applications, and resources, as well as the types of actions that can be taken
#### Impact on security : 
- the way access privileges are assigned influences overall system security.
####  Audit objectives:
- verify that access privileges are consistent with the separation of incompatible functions and adhere to organizational policy.
#### Audit Procedures:
1. Policy Review: Assess the organization’s policies for separating incompatible functions
2. Privilege Review: Examine user privileges against job descriptions / positions
3. Personnel Review: Verify security clearance checks performed.
4. Log On Times Review: Ensure log on permissions match  tasks  performed.
### b) Password control 
A secret code used by users to access systems, applications, data files, or network servers.
#### Function :
The operating system denies access if the correct password is not provided.
#### Password Control Options:
- Reusable Passwords: same password is used repeatedly.
-  One-Time Passwords: a new password for each session.
####  Audit objectives:
Ensure the organization has an adequate and effective password policy
#### Audit Procedures:
1. Password Requirement Verification: Confirm passwords are required for all users
2. User Instruction: Instruct new users on password use and importance
3.  Password Change Procedures: Review regular password change procedures
4. Password Standards Assessment: Assess password creation standards
5. Weak Password Identification: Review the password file to identify and disallow weak passwords
6.  Password File Encryption: Verify password file encryption
### c) Virus control
#### Negative Effects of Malware : 
• Data Corruption & Destruction
• Degraded Computer Performance
• Hardware Destruction
• Privacy Violations
• Significant Personnel Time for Damage Repair
####  Audit objectives:
- Prevention Focus:
Verify current procedures and management policies to combat Malware infection and spread
#### Audit Procedures:
1. Personnel Awareness: Review employee awareness on Malware
2. Software Testing: Review sandboxed software testing before deployment
3.  Antiviral Software: Confirm upto date antivira software and update procedures
### d) Audit trail control
- logs that record the activities of users and processes within the operating system, providing a historical record of actions and events.
- help in monitoring, detecting unauthorized access, and identifying issues within the system
####  Audit objectives:
- Ensure that audit trails are 
	- comprehensive, 
	- accurately maintained, and
	- effectively used 
	for monitoring system activity and detecting security breaches.
#### Audit Procedures:
1. Review Audit Trail Configurations: Catch all events such as  logins, access to sensitive data, and administrative actions
2. Examine Log Integrity:  ensure they are tamper-proof and securely stored.
3. Monitor Audit Trail Usage: Verify regular audit trail monitoring by authorized personnel
4. Retention Policy: ensuring logs are kept for an appropriate period and archived securely.
