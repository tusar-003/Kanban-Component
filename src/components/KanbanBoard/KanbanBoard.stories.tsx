import type { Meta, StoryObj } from "@storybook/react";
import { KanbanBoard } from "./KanbanBoard";
import { useKanbanBoard } from "../../hooks/useKanbanBoard";
import { sampleColumns, sampleTasks } from "./sampleData";

const meta: Meta<typeof KanbanBoard> = {
  title: "Kanban/KanbanBoard",
  component: KanbanBoard,
};
export default meta;

type Story = StoryObj<typeof KanbanBoard>;

const WithState = ({
  initialColumns,
  initialTasks,
}: {
  initialColumns: typeof sampleColumns;
  initialTasks: typeof sampleTasks;
}) => {
  const { columns, tasks, onTaskMove, onTaskCreate, onTaskUpdate, onTaskDelete } =
    useKanbanBoard({ initialColumns, initialTasks });

  return (
    <KanbanBoard
      columns={columns}
      tasks={tasks}
      onTaskMove={onTaskMove}
      onTaskCreate={onTaskCreate}
      onTaskUpdate={onTaskUpdate}
      onTaskDelete={onTaskDelete}
    />
  );
};

/** 1. This is the Default state */
export const Default: Story = {
  render: () => (
    <WithState initialColumns={sampleColumns} initialTasks={sampleTasks} />
  ),
};

/** 2. This is the Empty State */
export const Empty: Story = {
  render: () => (
    <WithState initialColumns={sampleColumns.map(c => ({ ...c, taskIds: [] }))} initialTasks={{}} />
  ),
};

/** 3. This is the Large Dataset (simple) */
export const LargeDataset: Story = {
  render: () => {
    const manyTasks = { ...sampleTasks };
    const manyColumns = sampleColumns.map(col => ({
      ...col,
      taskIds: [...col.taskIds],
    }));

    for (let i = 0; i < 30; i++) {
      const id = `extra-${i}`;
      manyTasks[id] = {
        id,
        title: `Extra task ${i}`,
        status: "todo",
        createdAt: new Date(),
        priority: "low",
        tags: ["extra"],
      };
      manyColumns[0].taskIds.push(id);
    }

    return (
      <WithState initialColumns={manyColumns} initialTasks={manyTasks} />
    );
  },
};

/** 4. This is the Mobile view – just change viewport in Storybook controls */
export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: "iphone14",
    },
  },
  render: () => (
    <WithState initialColumns={sampleColumns} initialTasks={sampleTasks} />
  ),
};

/** 5. This is the Interactive Playground – allow controls to change priorities via args if you want (minimal example just reuses Default) */
export const Playground: Story = {
  args: {},
  render: () => (
    <WithState initialColumns={sampleColumns} initialTasks={sampleTasks} />
  ),
};
