# What are Language-Based Systems 🔤 ?

### A. Core Concept & Analogy

A **Language-based system** organizes its software structure to mirror the built-in features and paradigms of the specific programming language being used.

- **Analogy:** Think of a Lego set 🧱 where the pieces can only snap together using the exact knobs and tubes built into the plastic. The structure of the final castle is dictated entirely by the design of the bricks themselves.
    

### B. Anatomy

- **Components:** Small units of code containing data and behavior, defined by the language rules (such as functions, procedures, or objects).
    
- **Connectors:** Direct, language-level mechanisms used to invoke behavior (such as explicit subroutine calls or method invocations).
    

Within this style, there are three primary variations you need for your notes: **Main Programs and Subroutines**, **Abstract Data Types**, and **Object-Oriented Design**.

## Variation A: Main Program and Subroutines 📑

### 1. Anatomy

- **Components:** A single "Main" program (the controller) and a collection of "Subroutines" (functions or procedures).
    
- **Connectors:** Subroutine/function calls.
    

### 2. Design Example

A basic command-line calculator utility. The `main()` function reads user input, decides which operation to perform, and calls separate subroutines like `add()` or `subtract()`.

>[!note]
>- The main program and subroutine architectural style is best suited for
computation-focused systems.
### 3. Pros & Cons

- **Pros:**
	- Very clear top-down execution flow; maps directly to how hardware executes instructions sequentially.
	- When functions are well defined and do not produce side effects, they are considered like “black boxes.” Given an input, they will always have the same output. Further, library functions are easily integrated into programs.
    
- **Cons:** Subroutines often rely on shared global data. If one subroutine accidentally modifies a global variable incorrectly, it can cause bugs across the entire system (**Global Data Vulnerability**).

>[!note]
>- Each subroutine may have its own local variables.
>- A subroutine has access to all data within its scope.
>- To access data outside its scope, data may be passed into the subroutines as parameters, by value or by reference, and data may be passed out of a subroutine as a return value.
>- A principle of this paradigm is “one entry, one exit per subroutine,” which makes the control flow of the subroutine easier to follow.

![[main-program-and-subroutine-architecture-l.png]]
## Variation B: Abstract Data Types (ADTs) 📦

### 1. Anatomy

- **Components:** A data representation combined with a set of closed operations (functions) that manipulate that data.
    
- **Connectors:** Function calls that invoke these specific operations.
    

### 2. Design Example

A `Stack` ADT. The internal array or list holding the elements is completely hidden from the rest of the program. The program can only interact with the stack using predefined operations: `push()`, `pop()`, and `peek()`.

Plaintext

```
// The program cannot do this:
stack.internalArray[5] = "corrupted data"; 

// The program must do this:
stack.push("valid data");
```

### 3. Pros & Cons

- **Pros:** **Information Hiding.** The internal implementation can be completely changed (e.g., switching from an array to a linked list) without breaking the rest of the program, as long as the operations (`push`/`pop`) stay the same.
    
- **Cons:** There is a slight performance overhead due to calling functions instead of accessing data directly.
## Variation C: Object-Oriented Design (OOD) 🧬

### 1. Anatomy

- **Components:** Objects that encapsulate both data (attributes) and behavior (methods).
    
- **Connectors:** Method invocations (one object directly calling a method on another object).
    
>[!note]
>Decomposition - breaks a whole into parts.
Generalization - allows you to factor out conceptual commonalities.
### 2. Design Example

A banking application where a generic `Account` parent class has a method called `calculateInterest()`. A child class like `SavingsAccount` inherits that method automatically, allowing developers to reuse the code without rewriting it.

### 3. Pros & Cons

- **Pros:** **Code Reuse** via inheritance and a close mapping to real-world entities, making the system intuitive to design.
    
- **Cons:** **Tight Coupling.** If a method signature changes in a parent class, it can cause a chain reaction that breaks multiple child classes and any objects interacting with them.

### OO Design Patterns
- Creational Patterns
- Structural Patterns
- Behavioral patterns