UML **activity diagrams** are essentially advanced flowcharts that model the dynamic behavior of a system. 🔄 They show the step-by-step flow of control or data, making them perfect for visualizing business processes, software workflows, or use cases.

Instead of just showing _what_ pieces exist in a system, an activity diagram explains _how_ those pieces interact over time to accomplish a task.

## Activity 
**Activity** is a parameterized [behavior](https://www.uml-diagrams.org/common-behaviors.html#behavior) represented as coordinated flow of [actions](https://www.uml-diagrams.org/activity-diagrams-actions.html).

The **flow of execution** is modeled as activity nodes connected by activity edges. A node can be the execution of a subordinate behavior, such as an arithmetic computation, a call to an operation, or manipulation of object contents. Activity nodes also include flow of control constructs, such as synchronization, decision, and concurrency control. Activities may form invocation hierarchies invoking other activities, ultimately resolving to individual actions. In an object-oriented model, activities are usually invoked indirectly as methods bound to operations that are directly invoked.

![[activity.png]]
## Activity Diagram Notations

![[activity shapes.png]]

- 🟢 **Start Node (Initial Node):** A solid black circle. It tells you exactly where the process kicks off. A diagram can only have one starting point.
    
- 矩 **Action State:** A rectangle with rounded corners. This represents a single step or action in the process (e.g., "Enter Password" or "Calculate Total").
    
- ➡️ **Control Flow:** An arrow connecting the shapes. It shows the direction the process is moving.
    
- 🛑 **End Node (Final Activity Node):** A solid black circle inside another circle (a bullseye). This marks where the entire workflow stops.
    

## 🔀 Branching the Flow

Processes rarely run in a single straight line. To handle choices, we use a **Decision Node**, which is represented by a **diamond shape** 💎.

An arrow goes into the diamond, and two or more arrows come out. Each outgoing arrow has a condition written next to it inside square brackets `[ like this ]`. These are called **guard conditions**. The process can only follow the path if that condition is true.

For example, if you are logging into an app:

- One path might be `[ password correct ]` -> leads to the homepage.
    
- The other path might be `[ password incorrect ]` -> leads to an error message.
### Example
To see how this works in practice, let's imagine you are drawing a quick diagram for a **coffee vending machine**. The user inserts money, and the machine checks if it's enough.

If the machine checks the money, what would the two guard conditions coming out of that decision diamond look like?

> Answer: 
> In a standard UML activity diagram, we would write those inside square brackets next to the arrows leaving the decision diamond, like this:
> - `[ funds sufficient ]` $\rightarrow$ leads to the **Serve Coffee** action.  
> - `[ funds insufficient ]` $\rightarrow$ leads to another action, like **Display Error** or **Return Change**.

### A basic activity diagram - flowchart like
![[02-basic-activity-diagram.png]]

## 🛠️ Adding Parallel Actions: Forks and Joins

Now, let's look at what happens when a process needs to do multiple things at the _same time_.

In a coffee machine, once the funds are sufficient, the machine might need to do two things at once: **Brew Coffee** AND **Drop Cup**.

To show that actions are happening in parallel, we use two matching symbols:

- 🌿 **Fork:** A solid black bar with _one_ arrow going in and _multiple_ arrows coming out. This splits the flow into parallel tasks.
    
- 🤝 **Join:** A solid black bar with _multiple_ arrows going in and _one_ arrow coming out. This brings the parallel tasks back together. The process cannot move past the join bar until **all** parallel tasks entering it are finished.

☕️ After the cup is dropped and the coffee is brewed, the machine brings those two paths back together at the **Join** bar, and the next single action is **Serve Coffee** (or **Dispense Drink**).

To finish the entire diagram, an arrow would go from **Serve Coffee** straight to the **Final Activity Node** (the bullseye symbol) to show the process is complete.

## 🏛️ Organizing the Diagram: Swimlanes

As processes get more complicated, it can be hard to tell _who_ is doing _what_. To fix this, activity diagrams use **Swimlanes**.

Swimlanes are vertical or horizontal columns that break the diagram into zones based on responsibility.

In our vending machine example, we could have two swimlanes:

1. **Customer:** For actions like _Insert Money_ and _Take Coffee_.
    
2. **Machine:** For actions like _Check Funds_, _Brew Coffee_, and _Dispense Drink_.
    

This makes it instantly clear which actions belong to the user and which belong to the internal system.

>[!note]
>A swimlane is a way to group activities performed by the same actor on an activity diagram or to group activities in a single thread. Here is an example of a Swimlane activity diagram for modeling Staff Expenses Submission:

![[06-use-of-swimlane-in-activity-diagram.png]]

## Activity Diagram Example - Student Enrollment

This UML activity diagram example describes a process for student enrollment in a university as follows:

- An applicant wants to enroll in the university.
- The applicant hands a filled out copy of Enrollment Form.
- The registrar inspects the forms.
- The registrar determines that the forms have been filled out properly.
- The registrar informs student to attend in university overview presentation.
- The registrar helps the student to enroll in seminars
- The registrar asks the student to pay for the initial tuition.

![[05-activity-diagram-example-student-enrollment.png]]

## Activity Diagram vs Flow Chart

| **Flowchart**                                                           | **Activity Diagram**                                                  |
| ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Represents the step-by-step flow of a process or algorithm          | Represents the flow of activities and actions in a system         |
| Used mainly for procedural or algorithmic logic                     | Used to model workflows and business processes                    |
| Focuses on control flow using symbols like start, process, decision | Focuses on activities, decisions, parallel flows, and transitions |
| Simple and easy to understand                                       | More expressive and detailed than flowcharts                      |
| Commonly used in programming and problem-solving                    | Commonly used in UML for system and process modeling              |
| Does not support concurrency well                                   | Supports parallel and concurrent activities                       |
