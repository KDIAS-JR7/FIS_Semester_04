#### A. Core Concept & Analogy

An **Interpreter-based system** executes a set of source code or pseudo-instructions line-by-line using a virtual machine or software engine, rather than compiling the code into native machine language beforehand.

- **Analogy:** Think of a live translator at a conference 🎤. Instead of translating a whole book ahead of time (compiling), the translator listens to one sentence and translates it immediately for the audience (interpreting).
    

#### B. Anatomy

- **Components:** 1. An **Execution Engine** (the interpreter/virtual machine).
    
    2. A **Memory Store** (holds the current state and program variables).
    
    3. A **Control Store** (holds the script or instructions being executed).
    
- **Connectors:** Internal data structures and control loops that fetch, decode, and execute instructions sequentially.

##### Scripts and Macros
Interpreter-based systems allow end users to write scripts, macros, or rules that access, compose, and run the basic features of those systems in new and dynamic ways. It provides users with flexible and portable functionality that can be applicable in a variety of commercial systems.

 1. **Scripts** 
 Often used for automating common tasks, such as scheduling tasks, performing repetitive actions, and composing complex tasks that invoke other commands.
 
 2. **Macros**
 Macros are an evolution of scripts that became popular with the introduction of graphical user interfaces. A macro records keyboard and mouse inputs, so they may be executed later.

>[!note]
> - With an interpreter, end users can add functionality to a system and extend existing functionality of a system, by composing pre-existing functions together in a specific sequence, in order to create something new.
>- Interpreter-based systems encourage end users to implement their own customizations. This is further supported by systems that offer an easier-to-use language with domain-specific abstractions suited to the needs and thinking of the end users.
#### C. Design Example

**Web Browsers running JavaScript.** The browser contains a JavaScript engine (like V8 in Google Chrome) that reads the script file line-by-line and executes the instructions directly on the user's computer.

#### D. Pros & Cons

| **Advantages 👍**                                                                                                                               | **Disadvantages 👎**                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Rapid Prototyping:** Code can be modified and tested instantly without waiting for a compilation phase.                                       | **Slower Execution Speed:** Interpreting code line-by-line during runtime is significantly slower than executing pre-compiled machine code. |
| **Platform Independence and Portability:** The same script can run on any device, as long as that device has the correct interpreter installed. | **Security Risks:** Source code is often exposed directly to the client or environment, making intellectual property harder to protect.     |
![[IntepreterJVM.png]]