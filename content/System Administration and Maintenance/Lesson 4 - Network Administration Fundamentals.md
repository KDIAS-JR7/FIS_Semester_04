# What is a Network?
- a collection of devices connected together to exchange information.
# Why Networks are Important?
Modern services depend on Networking:
- Email
- File sharing
- Web servers
- Databases
- Cloud services

# Common Network Components
- Computers
- Servers
- Printers
- Switches
- Routers
- Firewalls
- Wireless Access Points
# End Devices 
- Devices used by users or services
	- Desktop Computers
	- Laptops
	- Servers
	- Printers
	- Mobile Devices

# Network Devices a SA Encounters
- Switches
- Routers
- Firewalls
- Wireless Access Points(WAP)
- Network Attached Storage (NAS)

## Switch 
- connect multiple devices within the same Local Area Network (LAN).
### Uses of a switch 
- isolate traffic ( trough VLANs)
	- Ex: Isolate management VLAN(commonly vlan 99) for management traffic such as ssh/telnet
- set policies 
	- Enforce Port Security (Restrict network access based on MAC addresses).
- segment networks. (through VLANs at layer 2)
	- Carve out different VLANs for different groups 
	- Ex: VLANs for different departments of a faculty
## Router 
- connects a local network to the outside world (the Internet) or links two separate networks.
- Operates at Layer 3 (Network Layer)
- Segments networks at layer three( separates broadcast domains)
## Firewall
-  controls network traffic entering and leaving a network.
- Prevent unauthorized access 
- Enforce security policies 
- Protect servers and users
# OSI Model(Open Systems Interconnection) 
>[!note] Mnemonic for OSI layers 
>1. Please - Physical 
>2. Do - Data link 
>3. Not - Network 
>4. Throw - Transport 
>5. Sausage -Session
>6. Pizza - Presentation 
>7. Away - Application 

## 1. Physical
- physical and electrical hardware
- Examples: Cables, fiber optics, network adapters, hubs
>[!note]
>Hubs, Not Switches. Switches are Layer 2 devices
## 2. Data Link
- data transfer between devices on the same local network 
- Uses MAC addresses / Hardware addresses
- Ex: Layers 2 switches 
>[!note]
>Layer 3 switches or Multilayer switches exists, but they're a bit too advanced.
## 3. Network
- Deals with IP addresses.
- IP works at layer 3. 
### Routing 
- Determines the best path for data to travel across a physical network 
>[!note] 
>If the two devices communicating are on the same LAN, then the routing is unnecessary.
>But if they're in separate VLANs within the same Switch / LAN inter vlan routing is needed
## 4.Transport
- Responsible for end-to-end communication between the two devices.
- Ensures data is delivered reliably and in the correct order.
### Protocols
- TCP and UDP are found here
- TCP and UDP provide reliability to IP
### TCP vs UDP
- **UDP** is sessionless, and faster. It does _not_ provide reliability or re-transmit failed packets (it is a "best-effort" protocol).
- **TCP** uses sessions, and can re-transmit packets. Slower but more reliable than UDP.
## 5. Session
- responsible for opening and closing communication between the two devices
- time between when the communication is opened and closed is known as the session.
- ensures that the session stays open long enough to transfer all the data being exchanged, and then promptly closes the session in order to avoid wasting resources.
## 6. Presentation
- Prepares data for application layer 
-  responsible for the 
	- translation
	- encryption
	- compression 
		of data.
## 7. Application
- only layer that directly interacts with data from the user. 
- Software applications like web browsers and email clients rely on the application layer to initiate communications
### Protocols 
- SMTP (email)
- HTTP (web)
- FTP (file transfer)

# Responsibilities of Network Administration
- Creating a clean architecture
- Monitor connectivity
- Maintain network services
- Troubleshoot issues
- Document network infrastructure
- Coordinate with network engineers

## Clean Architecture 
- A network architecture should be as clean and simple to understand as it can be.
- should be possible to briefly describe the approach used in designing the network.
-  makes debugging network problems much easier.
- encompasses both physical and network protocols that are used on both hosts and network equipment.
## Common Architectures
- Spine-Leaf Architecture 
- Three tier Architecture
- Collapsed-Core Architecture
# Network Monitoring
- helps System administrators detect problems before users report them.
## Common Network Issues 
- Server unreachable
- High bandwidth usage
- Service outages
- Network failures

## Example NMS software
- SolarWinds 
# Documentation
>[!note]
>Network documentation is the practice of recording and storing essential information about a network’s infrastructure.

## What to document? 
1. Network diagrams: 
	- Logical Connections: Ex: Switch 1 connects to switch 2 through Fast Ethernet 1/7
	- Physical Connections: Ex: Router 3 is in x rack in y floor
2. Device configuration details:
	- IP addresses and Subnets 
	- SSH passwords 
	- SNMP versions
>[!note] tip
>_**Backup configurations:** Save and store configuration files! Always ensure the running-config is saved to the startup-config (NVRAM) so it survives a reboot. For security, avoid plain-text passwords; use SSH keys or secure AAA protocols."_
	
3. Inventory management:
	- Keeping track of all devices, software, and other network assets.
4. Security policies and access controls
	- who has access to specific areas of the network and how security is managed.
	- ACLs, locations and what's included
5. Incident logs and troubleshooting records
	- past incidents and their resolutions

# Why Is Network Documentation Important?
- Facilitates Network Scaling and Upgrades
- Supports Disaster Recovery and Business Continuity
- Strengthens Network Security 
- Simplifies Onboarding and Collaboration
# Quiz Questions 
**Question 4** A company has excellent network hardware. During an outage, recovery is delayed because administrators cannot identify device configurations or dependencies. Which practice would **MOST** reduce future downtime? 
**Answer:** Maintaining comprehensive network documentation 

---

**Question 6** A system administrator segments a LAN to isolate traffic and apply different policies to departments. Which device primarily enables this functionality? 
**Answer:** Switch

---

**Question 26** Which OSI layer directly interacts with user applications such as web browsers and email clients? **Answer:** Application 

---


**Question 39** Why is documentation considered essential in system administration?
**Answer:** It supports consistency, troubleshooting, and knowledge transfer 