## A. Core Concept & Analogy

A **Process Control system** is designed to maintain a specific, stable physical or virtual state by continuously monitoring the environment and responding to deviations from a target value.

- **Analogy:** Think of a driver maintaining a car's speed using cruise control 🚗. If the car slows down going uphill, the system taps the gas. If it goes too fast downhill, it eases off the gas.
    

## B. Anatomy

- **Components:** 
	1. **Controlled Variable:** The actual state being monitored (e.g., room temperature).    
    2. **Set Point:** The desired target value (e.g., 72°F).
    3. **Sensor:** Measures the current state.
    4. **Controller:** Computes the difference (error) between the measurement and the set point.
    5. **Actuator:** The mechanism that executes changes to influence the state (e.g., the furnace).
    
- **Connectors:** A continuous **Feedback Loop** that passes measurements and control signals between the components.
    
## C. Feedback Loops 
A feedback loop is one of the most basic forms of process control. It has four basic components: a sensor, a controller, an actuator, and the process itself.
1. The Sensor - monitors some kind of important information.
2. The controller- The controller is the logic of the system.
3. The actuator- the physical method of manipulating the process.
4. The process - what is trying to be controlled.
![[feedbackLoop.png]]

###  Open loop 
![[openLoop.png]]


## D. Feedforward
- Feedforward control occurs in systems with processes in series. Information from an upstream process can be used to control a downstream process.
- Feedforward control requires a good model of how process response and deals with unknown events.
- These systems are often used in conjunction with feedback loops.

![[feedForward.png]]
## E. Design Example

An **Automated Chemical Refining Plant**. Sensors continuously measure the pressure inside a reaction tank. If the pressure exceeds the safe set point, the controller automatically triggers an actuator valve to vent the excess gas.

## F. MAPE-K structure
- More complex problems will have many sensors and ways to control the process. 
- Process control architecture for complex problems will therefore be more complex. Below is a diagram for a complex example of a self-driving car.
![[selfdrive.png]]

![[mapek.png]]
## G. Pros & Cons

| **Advantages 👍**                                                                                                       | **Disadvantages 👎**                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **High Stability:** Excellent at keeping complex, unpredictable environments operating within safe, precise boundaries. | **Mathematical Complexity:** Designing the timing and calibration of the feedback loop requires advanced control theory. |
| **Automation:** Operates continuously without requiring constant human intervention or oversight.                       | **Lag Time:** If the system takes too long to respond to a change, it can overcorrect and cause dangerous oscillations.  |