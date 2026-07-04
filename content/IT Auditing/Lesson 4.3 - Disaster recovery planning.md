![[disasterTypes.png]]

# Steps of Disaster recovery planning
A. Identify critical applications
B. Create a disaster recovery team
C. Provide site backup
D. Specify backup and off-site storage procedures

## A. Identify critical applications
-  Identify the firm’s critical applications and associated data files
- Focus of recovery effort on restoring applications critical to the short-term survival of the organization
- Collaboration Required with Active Participation from : 
	- User Departments
	- Accountants
	- Auditors
- Common Misconceptions:
	- Not just a technical computer issue
	-  Should not be solely delegated to IT professionals

- **Tier 1 (Mission-Critical):** Apps that cause immediate financial or legal ruin if down (e.g., e-commerce storefronts, payment gateways).
- **Tier 2 (Important):** Apps needed for daily operations but can handle a few hours of downtime (e.g., internal HR portals, inventory management).
- **Tier 3 (Non-Critical):** Apps that can be offline for days without major impact (e.g., historical data archives).

During this phase, you must define two critical metrics for each application:

- **RTO (Recovery Time Objective):** _How fast_ do we need to get this app back online?
- **RPO (Recovery Point Objective):** _How much data_ can we afford to lose (measured in time, e.g., 1 hour of data)?
## B. Create a disaster recovery team
Your DR team should include:

- **DR Commander/Coordinator:** The decision-maker who officially declares a disaster and directs the response.
- **Technical Leads:** Infrastructure, network, and database engineers who handle the actual failover and data restoration.
- **Communications Lead:** Handles internal updates to employees and external PR to customers/media.
- **Legal/Compliance Officer:** Ensures data handling during a crisis doesn't breach regulations (like GDPR or HIPAA).
## C. Provide site backup
#### 1. Mutual Aid Pact

This is a "handshake" agreement (though legally contracted) between two organizations with similar technical setups. If Company A goes down, Company B lets them use their spare capacity, and vice versa.

- **Pros:** Extremely low cost. You aren't paying for a dedicated third-party facility.
    
- **Cons/Risks:** **High risk of failure.** If a regional disaster hits (like a major hurricane or power grid failure), _both_ companies might be affected simultaneously. Additionally, Company B might not actually have enough spare computing power to run Company A's workloads without crippling their own operations. Trust and privacy/confidentiality are also major hurdles.
#### 2. Empty Shell (Cold Site)

A shell is essentially real estate. It's a secure room or building that has electricity, HVAC (cooling), and basic network jacks, but the racks are empty.

- **Pros:** Much cheaper than a hot site; good for long-term recovery of non-critical systems.
- **Cons/Risks:** **Very long activation time.** If a disaster strikes, you have to physically ship servers to the site, install them, configure the network, and restore data from tapes or cloud backups. This can take days or weeks, making it a poor choice for mission-critical apps.

#### 3. Recovery Operations Center (Hot Site)

A hot site is a fully operational, mirrored clone of your data center. The hardware is already racked, powered on, and actively synchronizing data with your primary site.

- **Pros:** **Near-zero downtime.** If your primary site goes dark, traffic can failover to the hot site almost instantly (or within a few hours), resulting in minimal data loss.
- **Cons/Risks:** Very expensive. You are essentially paying double for hardware, licensing, and maintenance.

#### 4. Internally Provided Backup

If an organization is large enough to own multiple data centers (e.g., a primary site in New York and a secondary site in Chicago), they can split their workloads. If one data center fails, the other internal data center absorbs the traffic.

- **Pros:** Complete control over security, data handling, and infrastructure. No reliance on third-party vendors or competitors.
- **Cons/Risks:** Massive capital expenditure (CapEx). It requires a highly skilled, internal engineering team to maintain geographic load balancing and seamless replication.


### Summary Comparison

To help you visualize how these four options stack up against each other in terms of cost and recovery speed (RTO):

| **Strategy**           | **Cost** | **Recovery Speed (RTO)**  | **Key Risk**                                                       |
| ---------------------- | -------- | ------------------------- | ------------------------------------------------------------------ |
| **Mutual Aid Pact**    | Lowest   | Slow to Medium            | Partner might back out, suffer the same disaster or even backstab. |
| **Empty Shell (Cold)** | Low      | Very Slow (Days/Weeks)    | Hardware lead times and setup delays.                              |
| **Hot Site**           | High     | Very Fast (Minutes/Hours) | High ongoing operational cost.                                     |
| **Internal Backup**    | Highest  | Fast to Instant           | Requires massive internal scale and budget.                        |
## D. Specify backup and off-site storage procedures
- **Automatic Backup** - All data files, applications, documentation, and supplies needed to perform critical functions should be automatically backed up
- **Secure Off-Site Storage** - Backed up data should be stored at a secure off-site location
- **Routine checks** - Data processing personnel should routinely perform backup testing and recovery testing. 
>[!warning] 
>Backups are useless if they're not up-to-date, corrupted or recovery procedures are either slow or not functioning at all.
### Examples of important Backups 
➢Operating System Backup
➢Application Backup
➢Backup Data Files
➢Backup Documentation
➢Backup Supplies and Source Documents

# Audit Objectives
1. Verify that management’s disaster recovery plan is adequate and feasible 
2.  Ensure the disaster recovery plan is strong enough to handle a major disaster 
3. Confirm the plan is realistic and can be put into action
	Ex: A DRP can be so drastic that it's actually impossible to implement 
4. Make sure the organization can still operate if its computer systems are lost

## Verifying a DRP
- **Site Backup** - Check if backup sites are available and ready
- **Critical Application List** - Ensure a list of essential applications is maintained
- **Software Backup** - Verify that software is regularly backed up
- **Data Backup** - Confirm that data backups are up-to-date and stored securely
- **Backup Supplies, Documents, and Documentation** - Ensure all necessary supplies and documents are backed up
- **Disaster Recovery Team** - Check if the disaster recovery team is trained and ready
