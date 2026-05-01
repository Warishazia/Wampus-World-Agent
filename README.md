# Dynamic Wumpus Logic Agent

This project is a web-based implementation of a **Dynamic Wumpus World Logic Agent**
developed as part of an **Artificial Intelligence** course.

The project demonstrates how a **knowledge-based agent** uses **propositional logic**
and **resolution-based inference** to reason about its environment and make decisions
under uncertainty.

---

## Project Overview

The Wumpus World is a classical problem in Artificial Intelligence where an agent
operates in a grid-based environment containing hidden dangers such as:

- Pits
- A Wumpus (monster)

The agent does not know the locations of these hazards in advance.
Instead, it receives percepts from the environment:

- **Breeze**: indicates that a pit may exist in an adjacent cell
- **Stench**: indicates that the wumpus may exist in an adjacent cell

Based on these percepts, the agent updates its **knowledge base** and applies
logical inference to identify **safe** and **unsafe** cells.

---

## Key Concepts Used

- Knowledge-Based Agents
- Propositional Logic
- Resolution Refutation
- Logical Inference
- Agent Perception–Action Cycle

---

## Features

- Dynamic grid size selected by the user
- Visual representation of the Wumpus World
- Knowledge base updated after every percept
- Logical inference of safe and dangerous cells
- Step-by-step agent movement for better understanding
- AI-themed user interface for clear visualization

---

## Technologies Used

- HTML – for structure and layout
- CSS – for styling and visual presentation
- JavaScript – for agent logic and inference

No external libraries or frameworks are used to keep the logic simple
and easy to explain during evaluation.

---

## How to Run the Project

### Option 1: Run Locally

1. Download or clone this repository
2. Open the project folder
3. Open the file `index.html` in any web browser
4. The application will start running

### Option 2: Run Online (Vercel)

1. Open the deployed Vercel link
2. Select the number of rows and columns
3. Click **Create World**
4. Click **Next Step** to observe agent reasoning and movement

---

## Agent Reasoning Cycle

The agent follows the following reasoning loop:

Perceive → Update Knowledge Base → Apply Resolution → Infer Safety → Move

This cycle repeats after every action taken by the agent.

---

## Academic Note

Agent movement is included only to improve visualization and demonstration.
The main focus of this project is **logical reasoning and inference**, not
path planning or optimization.

---

## Deployment

The project is deployed using **Vercel**, allowing it to be accessed online
for easy demonstration and sharing.

---

## Author

Name: Warisha Zia
Course: Artificial Intelligence  
Project Type: Knowledge-Based Agent (Wumpus World)

---

## License

This project is intended for **educational and academic use only**.
