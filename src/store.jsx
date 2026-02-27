import { create } from "zustand";

const fakeApiUpdate = (taskId, memberId) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({ taskId, memberId });
    }, 800);
  });

export const useStore = create((set, get) => ({
  loading: false,

  addTask: (title, description) => {
  set((state) => ({
    tasks: [
      ...state.tasks,
      {
        id: Date.now().toString(),
        title,
        description,
        status: "pending",
        assignee: null,
      },
    ],
  }));
},

addMember: (name, role) => {
  set((state) => ({
    members: [
      ...state.members,
      {
        id: Date.now().toString(),
        name,
        role,
        tasks: [],
      },
    ],
  }));
},

  tasks: [
    { id: "1", title: "Design UI", description: "Create wireframes", status: "pending", assignee: null },
    { id: "2", title: "API Integration", description: "Connect backend", status: "pending", assignee: null },
    {}
  ],

  members: [
    { id: "a", name: "Parth", role: "Designer", tasks: [] },
    { id: "b", name: "Sushil", role: "Developer", tasks: [] },
  ],

  getStats: () => {
    const tasks = get().tasks;
    return {
      total: tasks.length,
      assigned: tasks.filter(t => t.assignee).length,
      pending: tasks.filter(t => t.status === "pending").length,
    };
  },

  assignTask: async (taskId, memberId) => {
    set({ loading: true });

    const result = await fakeApiUpdate(taskId, memberId);

    set((state) => ({
      tasks: state.tasks.map(t =>
        t.id === taskId
          ? { ...t, assignee: memberId, status: "assigned" }
          : t
      ),
      members: state.members.map(m =>
        m.id === memberId
          ? { ...m, tasks: [...m.tasks, taskId] }
          : m
      ),
      loading: false,
    }));
  },
}));