# Audit Categories:
## 1. Intranet Risks
### Structure
- Small LANs and large WANs with thousands of nodes
### Usage
Connects employees within a building, across a campus, and between distant locations
### Common Activities:
• Email routing
• Transaction processing between business units
• Linking to the Internet

### Common Risks: 
- Man-In-The-Middle interception, modification and fabrication
- Access to Corporate Databases
- Rouge Privileged Employees
## 2. Internet Risks
### Major Business Risks:
1.  IP Spoofing:
	Pretending to be from the local address pool
2. DOS
	 Common types:
		TCP SYN flood(Half opened sessions)
		Smurf(Maasive ICMP echo / PING sweeps)
		Distributed Denial of Service (DDoS)
3. Equipment Failure:
	1. communications lines (Twisted pair,Optical fiber)
	2. Hardware(Routers, Switches, Multi layers switches)
	3. Software(Protocols ex: DHCP, OSPF)

# Controlling Networks
## 1. Controlling Risks from Subversive Threats
Attacks that manipulate, degrade, or erode the integrity of trusted systems from within, rather than relying on blunt perimeter breaches

### control techniques
• Firewalls
• Controlling Denial of Service Attacks
• Encryption
• Digital Signatures
• Digital Certificate
• Message Sequence Numbering
• Message Transaction Log
• Call-Back Devices

#### 1. Firewalls
- Purpose - Protects the intranet from outside intruders
- Function - Enforces access control between two networks

Firewalls provide;
1. Traffic Control: All `outside` traffic pass through firewalls
2. Authorization: Only authorized packets pass
3. Security: Resistant to penetration
![[firewall.png]]
- Some organizations use more than firewall to further segment the networks by layers
- It usually follows an order similar to; Internet> Firewall > DMZ > Firewall > IDS and IPS > Intranet
#### 2. Controlling Denial of Service Attacks
1. Smurf - Block ICMP echo on servers during production(enable for maintenance and Troubleshooting)
2. DDOS - Invest in IPS and Defense in Depth(DDOS are inherently difficult to prevent due to the distributed nature)
#### 3. Encryption
1. Public key Encryption
	Freely distributed to anyone. It is used by a sender to encrypt a message or data.
2. Private key encryption
	Known only to the owner. It is required to decrypt the message encrypted by the public key.

- **Diffie-Hellman:** A key agreement algorithm used by two parties to securely generate a shared symmetric key over an insecure channel, without actually transmitting the key itself.
#### 4. Digital Signatures
Ensures the message or document was not tampered with after the signature was applied

### Audit Objectives
 Objective- Verify security and integrity of financial transactions
 - Detect and prevent illegal access from Internet and Intranet
 - Encrypt data at transit 
 - Preserve integrity of data and physical security
### Audit Procedures
-  Firewall Review: Balance Security vs Availability
-  Intrusion Prevention System (IPS): Verify IPS presence and Deep Packet Inspection
-  Data Encryption Key Security: Review encryption key management procedures
- Encryption Process Verification: Observe a test message at various endpoints(Packet capture software ex: wireshark)
- Message Transaction Logs: Ensure Chronological message order
-  Callback Feature Test: Test against an outside unauthorized call
## 2. Controlling Risks from Equipment Failure
-  Line Errors:
	• Echo Check - Verify that the data sent matches the data received
	• Parity Check - Check for errors in data transmission by adding a parity bit
### Audit Objectives:
• Assess how well the organization controls and prevents equipment failure
### Audit Procedures:
• Review and test line error detection methods
• Evaluate the effectiveness of error-checking mechanisms
	 (ex - Echo Check, Parity Check).
