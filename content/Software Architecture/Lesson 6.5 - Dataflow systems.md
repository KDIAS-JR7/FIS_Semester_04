#### A. Core Concept & Analogy

A **Dataflow system** passes a stream of data through a succession of independent processing components. The most common variation is the **Pipes and Filters** architecture.

- **Analogy:** Think of an automated car wash 🚗. A car moves along a track (the pipe). It goes through a water spray (filter 1), then soap application (filter 2), then giant brushes (filter 3), and finally a dryer (filter 4). Each station does one specific job and doesn't care what the other stations are internally doing.
    

#### B. Anatomy

- **Components (Filters):** Independent modules that transform or process the data they receive. They do not retain global state.
    
- **Connectors (Pipes):** Channels that buffer and transport the stream of data from the output of one filter to the input of the next.

![[PipesnFilters.png]]

![[PipesnFilters2.png]]
#### C. Design Example

**Unix Command-Line Pipelines.** You can string together independent tools using the pipe (`|`) character:

Plaintext

```
cat names.txt | grep "Smith" | sort
```

Here, `cat` reads the file, `grep` filters for the name "Smith", and `sort` alphabetizes the final list. Each tool is a completely reusable filter.

#### D. Pros & Cons

| **Advantages 👍**                                                                                                                  | **Disadvantages 👎**                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **High Reusability:** Filters can be mixed and matched in different combinations for different tasks.                              | **Data Format Overhead:** Filters must agree on a common data format (like text or JSON), which can require constant parsing and unparsing.                                         |
| **Parallel Execution:** Different filters can run at the same time on different chunks of data, boosting performance.              | **No Interactive Control:** It is difficult to use this style for applications that require real-time user interaction or complex feedback loops.                                   |
| **Abstraction:** Filters can be treated as black boxes. Users of the system do not need to know the inner workings of each filter. | **Overload:** Filters may get overloaded with massive amounts of data to process. If one filter is working to process large amounts of data, other filters maybe waiting for inputs |
|                                                                                                                                    |                                                                                                                                                                                     |
>[!note]
>- This architecture cannot be used for interactive applications. Applications that require rapid responses will not find this architecture suitable, as data transfers and transformations take time depending on the amount of data being transmitted.
