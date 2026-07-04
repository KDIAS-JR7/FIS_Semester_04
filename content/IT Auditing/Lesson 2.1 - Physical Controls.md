
>[!note]
> This class of controls relates primarily to the human activities employed in accounting systems.

- They maybe purely manual(Ex: physical custody of assets) or use of computers to record transactions and update accounts
- Physical controls do not relate to the computer logic that performs accounting tasks  but the human activities that trigger/utilize their results. 
>[!note]
>Physical controls does not just apply to pen and paper scenarios. Computers can be used, but the controls only apply to the people using them.

There are  Six categories of physical control activities
I. transaction authorization,
II. segregation of duties,
III. supervision
IV. accounting records,
V. access control,
VI. independent verification

## 1.Transaction authorization
The primary objective of transaction authorization is to ensure that all business activities are valid, legitimate, and aligned with management’s objectives. Without strict authorization protocols, employees could inadvertently or intentionally enter into agreements that harm the company.

- **General Authorization:** Automatic approval for routine, everyday transactions that fall within pre-set parameters. For example, a system allowing a cashier to approve returns under $50.
    
- **Specific Authorization:** Case-by-case approval required for high-value or unusual transactions. This usually requires upper-management review.
    
- **Risks Mitigated:** Unauthorized spending, theft of inventory via fake sales, and unauthorized modification of vendor terms.
## 2. Segregation of Duties
Segregation of duties is the cornerstone of internal control. It is designed to ensure that no single individual has the power to both perpetrate and conceal fraud or errors in the normal course of their duties.

To achieve effective SoD, management must separate three core objectives:

### 1. Authorization and Processing of transactions 
The segregation of duties should be such that the authorization for  transaction is separate from the processing of the transaction

>Ex: purchasing department should not initiate purchases until the inventory control department gives authorization
### 2. Asset custody and record keeping
 Responsibility for asset custody should be separate from the recordkeeping responsibility

> Ex: The department with custody of physical assets should not also keep the official inventory records.
> The warehouse can store goods, but inventory management keeps the records

When a single individual or department has responsibility for both asset
custody and record keeping, the potential for fraud exists
### 3. Collusion among Incompatible responsibilities
 - The organization should be structured so that a successful fraud requires collusion between two or more individuals with incompatible responsibilities

- For most people, the thought of approaching another employee with the proposal to collude in a fraud presents an insurmountable psychological barrier

- The fear of rejection, double cross and subsequent disciplinary action discourages these collusions

 - However, when employees with incompatible responsibilities work together daily in close quarters, the resulting familiarity tends to erode this barrier
 
- For this reason, the segregation of incompatible tasks should be physical as well as organizational

>[!note]
>**The Rule of Thumb:** If one person controls any two of these functions, the risk of fraud increases exponentially. For instance, if an employee has custody of cash _and_ records the transactions, they can steal money and alter the accounting records to hide the theft.

## 3. Supervision
In an ideal world, every business would have enough staff to perfectly segregate all duties. In reality, small businesses or small departments often face personnel constraints. Supervision serves as a **compensating control** when ideal segregation of duties is not feasible.

- **Role in Internal Control:** Proactive management oversight ensures that employees are performing their assigned tasks correctly and ethically. It acts as a preventive and detective boundary simultaneously.
    
- **Key Elements:** Reviewing daily logs, observing employee behavior, approving exceptions on the fly, and training staff on compliance.
    
- **Risks Mitigated:** Employee collusion, operational inefficiencies, and errors resulting from a lack of oversight.

## 4. Accounting Records

Accounting records provide the evidence needed to reconstruct financial history. They establish an **audit trail**, allowing auditors and managers to trace a transaction from its origin (a source document) all the way to its final destination (the financial statements), and vice versa.

- **Source Documents:** Receipts, invoices, shipping logs, and purchase orders act as the baseline proof that an event occurred.
    
- **Pre-numbered Sequences:** Using sequentially numbered documents (like checks or invoices) ensures that no document is missing or processed twice. If invoice #1002 and #1004 are present but #1003 is missing, it triggers an immediate investigation.
    
- **Risks Mitigated:** Lost or misplaced transactions, double-billing clients, and untraceable financial discrepancies.
## 5. Access Control

Access control restricts the ability of personnel to interact with physical assets and digital information systems. It ensures that only individuals with a verified "need-to-know" or "need-to-use" can access specific resources.

- **Physical Access Controls:** * Locked safes, vaults, and secure warehouses.
    
    - Biometric scanners, keycards, and security guards.
        
    - Alarms and video surveillance.
        
- **Logical (Digital) Access Controls:**
    
    - Password policies, multi-factor authentication (MFA), and firewalls.
        
    - Role-Based Access Control (RBAC), which restricts software permissions based on an employee's specific job title. (e.g., A sales rep cannot access the payroll module).
        
- **Risks Mitigated:** Intellectual property theft, physical asset misappropriation, hacking, and unauthorized data manipulation.

## 6. Independent Verification

Independent Verification consists of reviews and checks performed _after_ the fact by individuals who had no part in the original transaction or record-keeping process. This assesses the performance of individuals and the integrity of the transaction system itself.

- **How it Differs from Supervision:** Supervision happens in real-time while the work is being done. Independent verification happens after the work is completed to verify its accuracy.
    
- **Common Applications:**
    
    - **Bank Reconciliations:** Comparing the internal cash ledger against the independent bank statement.
        
    - **Inventory Counts:** Conducting a physical count of goods in the warehouse and matching it against the perpetual inventory records.
        
    - **Internal and External Audits:** Systemic evaluations of accounting processes by independent professionals.
        
- **Risks Mitigated:** Systematic errors, ongoing fraud schemes, and reporting inaccuracies that went unnoticed during daily operations.

## Real life Example

Let’s look at how these six physical controls work together dynamically by using a common business scenario: **The Purchasing and Cash Disbursements Cycle** (how a company buys inventory and pays its vendors).

Without these controls, this department is a prime target for fraud (e.g., employees writing checks to fake companies they own). Here is how the six controls protect the business:

### Scenario: Buying $25,000 worth of Inventory

```
[Purchase Requisition] ➔ [Purchase Order] ➔ [Receiving Report] ➔ [Vendor Invoice]
          │                     │                  │                 │
          ▼                     ▼                  ▼                 ▼
 1. Authorization      5. Access Control     4. Accounting     6. Independent
                                                Records         Verification
```

#### 1. Transaction Authorization

Before any money is spent, a department manager must fill out a _purchase requisition_. Because the amount is $25,000, it requires **Specific Authorization** from the VP of Operations. A regular purchasing clerk cannot just decide to buy this on their own.

#### 2. Segregation of Duties (SoD)

The company splits the responsibilities among different people to ensure no single person can steal the inventory or the cash:

- **Person A (Purchasing):** Approves and places the order with an approved vendor.
    
- **Person B (Warehouse):** Receives the physical inventory when it arrives.
    
- **Person C (Accounts Payable):** Records the invoice in the accounting system.
    
- **Person D (Treasurer):** Signs and mails the physical check.
    

#### 3. Supervision

In the warehouse, a supervisor oversees the unloading dock. When the delivery truck arrives, the supervisor ensures that the warehouse clerks actually open the boxes and count the items rather than just guessing, preventing laziness or collusion with the delivery driver.

#### 4. Accounting Records

When the inventory arrives, the warehouse clerk prepares a **Receiving Report**. This document is pre-numbered. The accounts payable clerk then performs a **three-way match** by gathering three distinct accounting records:

1. The _Purchase Order_ (what they authorized)
    
2. The _Receiving Report_ (what they actually got)
    
3. The _Vendor Invoice_ (what the vendor is charging)
    

If all three records match, the transaction is logged into the ledger.

#### 5. Access Control

- **Physical:** The inventory is immediately moved from the loading dock into a locked warehouse that requires a keycard to enter. The blank company checkbooks are locked in a safe in the treasurer's office.
    
- **Logical:** The purchasing clerk's computer password only allows them to create purchase orders; their software access restricts them from entering vendor invoices or printing checks.
    

#### 6. Independent Verification

At the end of the month, an accountant from the finance department (who does not write checks or buy inventory) performs a **bank reconciliation**. They match the bank statement's cash outflows against the company's ledger. If the treasurer wrote an unauthorized check to themselves, this independent review will expose the discrepancy.

### Summary of the Cycle

When these six controls overlap, it becomes nearly impossible to commit fraud or make a massive error without multiple systems failing or multiple employees actively colluding together.