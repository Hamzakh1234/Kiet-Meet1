import { create } from 'zustand';

const useStore = create((set) => ({
    user: null,
    setUser: (userData) => set({ user: userData }),
    logout: () => set({ user: null }),
    classes: [],
    addClass: (newClass) => set((state) => ({
        classes: [...state.classes, { ...newClass, id: Math.random().toString(36).substr(2, 9) }]
    })),
}));

export default useStore;
