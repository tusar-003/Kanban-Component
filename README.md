# Kanban Board Component

A reusable Kanban Board UI component built from scratch using **React**, **TypeScript**, **Tailwind CSS**, and **Storybook**, following all assignment requirements.



##  Live Storybook Demo



Live URL: [Kanaban-Component](https://kanbancomponent.netlify.app/)




##  Installation & Setup

```bash
# Install dependencies
npm install

# Run Storybook
npm run storybook

# Run Vite dev server (optional)
npm run dev
```

Ensure that Node.js version **18+** is installed.

---

##  Architecture Overview

This project implements a modular and maintainable Kanban Board UI using a component-driven architecture.

### **Core Components**

* **KanbanBoard** – The main board container; receives columns, tasks, and callbacks as props.
* **KanbanColumn** – Displays a single column with a list of tasks.
* **KanbanCard** – Represents an individual task card.
* **TaskModal** – For creating and editing tasks.

### **Primitive Components**

Reusable building blocks:

* **Button**
* **Modal**
* **Avatar** (shows assignee initials)

### **Hooks**

* `useKanbanBoard` – Manages Storybook demo state: task creation, update, delete, and movement.
* `useDragAndDrop` – Custom drag-and-drop logic using native HTML5 events (no external libraries).

### **Utilities**

* `task.utils.ts` – Task-related helpers (priority color, overdue check, reordering).
* `column.utils.ts` – Helpers for column task limits.

### **Data Model**

Each task contains:

* `id`, `title`, `description`, `status`, `priority`, `assignee`, `tags`, `createdAt`, `dueDate`

All columns include:

* `id`, `title`, `color`, `taskIds`, `maxTasks?`

---

##  Features

* ✔ Drag & drop tasks between columns
* ✔ Create, edit, and delete tasks
* ✔ Priority indicator with color coding
* ✔ Assignee avatar initials
* ✔ Tags and metadata on cards
* ✔ Responsive layout (desktop & mobile)
* ✔ Keyboard accessible task modal
* ✔ Storybook design system documentation

---

##  Storybook Stories

The following stories are included as required:

### **1. Default**

Standard Kanban board with sample tasks.

### **2. Empty State**

Board with no tasks across all columns.

### **3. Large Dataset**

Board populated with 30+ tasks to demonstrate overflow and scrolling.

### **4. Mobile View**

Same as Default but rendered in Storybook’s mobile viewport.

### **5. Interactive Playground**

A fully interactive board where users can drag, edit, create, and delete tasks.

---

##  Tech Stack

| Technology       | Purpose                         |
| ---------------- | ------------------------------- |
| **React**        | UI rendering                    |
| **TypeScript**   | Type safety & maintainability   |
| **Tailwind CSS** | Utility-first CSS styling       |
| **Storybook**    | Component documentation & demos |
| **Vite**         | Development bundler             |

---

##  Running the Component Locally

To verify that this project works for anyone:

```bash
git clone https://github.com/tusar-003/Kanban-Component-tusar.git
cd Kanban-Component-tusar
npm install
npm run storybook
```

You should now see the Storybook interface with all 5 stories.

---

##  Deployment

I use Netlify to deploy this component

* Netlify

Example Netlify settings:

```
Build command: npm run build-storybook
Publish directory: storybook-static
```

---

##  Implementation Summary (for submission)

This Kanban Board was implemented as a reusable React component that manages no internal state by itself. Instead, all state—tasks, columns, and updates—is passed through props to keep the component flexible and framework-agnostic. The UI is broken into modular components, including KanbanBoard, KanbanColumn, KanbanCard, and TaskModal, supported by primitive components like Button and Modal.

Task creation and editing are handled through a clean modal interface, while drag-and-drop uses a custom hook built on native HTML5 events, without any third-party libraries. The design follows a utility-first approach using Tailwind CSS. Storybook is used to document all behaviors, states, and responsive layouts, ensuring the component can be evaluated in isolation.

---

##  Contact

**Tusar Mondal**

Email: [tusar4553@gmail.com](mailto:tusar4553@gmail.com)

GitHub: [https://github.com/tusar-003](https://github.com/tusar-003)

---


