### 1. IT General Controls (ITGC)

Think of General Controls as the **foundation of the house**. They apply to the entire IT environment—all applications, databases, and the network infrastructure. If your general controls are weak, none of your specific accounting software programs can be trusted.

ITGCs typically cover a few core areas:

- **Access Security:** Ensuring only authorized users can log into the company network (e.g., Multi-Factor Authentication, strict password policies, revoking access immediately when an employee quits).
    
- **Change Management:** Controlling how software is updated. Programmers cannot just upload new code directly to the live accounting system. It must be tested in a sandbox environment and formally approved first.
    
- **Data Center and Network Operations:** Disaster recovery plans, daily data backups, and firewalls to protect against cyberattacks or power outages.
    

### 2. IT Application Controls

If General Controls are the foundation of the house, Application Controls are the **smart features inside a specific room**. These are narrow, automated blocks of logic built directly into a specific software application (like SAP, QuickBooks, or a payroll system) to ensure data is processed accurately.

They ensure that transactions are **Valid, Authorized, and Complete**. They are usually broken down into three phases:

|**Phase**|**Purpose**|**Real-World Example**|
|---|---|---|
|**Input Controls**|Checks data _before_ it enters the system.|A system error message if an HR clerk tries to enter "$500" instead of "$50" for an hourly wage (**Limit Check**), or leaves the "Employee ID" field blank (**Completeness Check**).|
|**Processing Controls**|Ensures data is calculated correctly during the transaction.|The system automatically calculating the 10% sales tax on an invoice so a human doesn't have to manually compute it and make a math error.|
|**Output Controls**|Ensures the results (reports/checks) are accurate and sent to the right person.|A secure system that only routes the monthly financial statement report to the CFO's encrypted email inbox.|