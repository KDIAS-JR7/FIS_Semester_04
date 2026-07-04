# Application Controls
Application controls are programmed procedures to prevent potential exposures that threaten specific applications, such as payroll, purchases, and cash disbursements systems

## a) Input controls
-  The data collection component of the information system is responsible for bringing data into the system for processing
-  ensure that transactions are valid, accurate, and complete
- Data input procedures can be
	- Source document input – requires human involvement
		-  some errors cannot be detected or corrected during the data input stage
		- Errors may require tracing the transaction back to its source
	- Direct input – use real-time editing techniques
		-  real-time editing techniques to identify and correct errors immediately, reducing the number of errors
### Classes of Input Control
1. Source document controls: Ensure accuracy of source 
2.  Data coding controls: Prevent errors related to data coding methods
3. Batch controls: Monitor and verify data integrity of multiple groups together
4. Validation controls: Check data against predefined criteria 
5. Input error correction : Detect/correct errors at input real-time
6.  Generalized data input systems : Use flexible input processes that can handle various data types
## b) Processing controls
### 1. Run to run controls
 Ensure data consistency between processes
### 2.  Operator intervention controls 
Manage and monitor manual interventions during processing 
### 3.  Audit trail controls
Provide a record of transaction flow for tracking and verifying processes
## c) Output controls
-  ensure that system output is not lost, misdirected, or corrupted, and that privacy is not violated
# Testing Computer Application Controls
## 1. Black box approach – (around the computer)
- Test without deep knowledge of the application internal logic 
-  Understand functional characteristics by analyzing flowcharts and interviewing knowledgeable personnel
-  Compare production input transactions with output results to test the application
### Output Analysis:
- Verify the application’s compliance with its functional requirements
### Advantage:
• No need to remove the application from service for testing
• Suitable for relatively simple applications
## 2. White box approach – (through the computer)
-  in-depth understanding of the internal logic of the application being tested
- Uses techniques to test application logic directly
- Employs small numbers of targeted transactions for specific internal logic 
###  Testing Benefits:
• Allows precise tests with known variables
• Results can be compared against objectively calculated outcomes
###  Common Tests of Controls:
• Authenticity tests
• Accuracy tests
• Completeness tests
• Redundancy tests
• Access tests
• Audit trail tests
• Rounding error tests

# Computer Aided Audit Tools and Techniques for Testing Controls (CAATT)
##  Approaches:
### 1. Test Data Method:

- The auditor creates a set of "dummy" or dummy transactions containing both valid and invalid data, then processes them through the client’s actual live application.
#### Base Case System Evaluation
This is an advanced variation of the Test Data Method. Instead of just testing a few random transactions, the auditor throws a **comprehensive set of test data** (the "Base Case") that tests _every single possible cryptographic path, rule, and error condition_ in the application.
#### Tracing
Tracing is like putting a GPS tracker on a single transaction. The auditor uses specialized audit software to follow a specific transaction step-by-step as it moves through the application's code.
### 2. The Integrated Test Facility
With standard Test Data, you risk messing up live data. **ITF solves this by creating a permanent, isolated "dummy" division or department** (e.g., "Vendor #9999" or "Branch Z") directly inside the client's _live_ production system.
### 3. Parallel Simulation
The auditor writes a separate program (a "simulation") that mirrors the exact processing logic of the client's application. They then feed the _exact same real, live data_ into both the client's program and the auditor's simulation program.

## Summary Of CAATT approaches

| **CAATT Approach**      | **How it Works**                                                   | **Live Environment?**         |
| ----------------------- | ------------------------------------------------------------------ | ----------------------------- |
| **Test Data**           | Inputs fake valid/invalid data to check if controls catch errors.  | Yes (but must clean up).      |
| **Base Case (BCSE)**    | Comprehensive test data covering 100% of the system's logic.       | Usually a test copy.          |
| **Tracing**             | Follows a transaction line-by-line through the actual source code. | Yes.                          |
| **ITF**                 | Creates a fake "ghost" department inside the live database.        | **Yes—completely live.**      |
| **Parallel Simulation** | Auditor builds a replica program to see if outputs match.          | No (uses real data, offline). |
