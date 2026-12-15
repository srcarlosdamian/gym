import { useCallback, useEffect, useState } from 'react';
import type { DayId, SundayScenario } from '../data/routine';
import { WEEKLY_ROUTINE } from '../data/routine';

export interface DateLog {
  completedSets: Record<string, boolean[]>;
  weights: Record<string, string>;
  checklist: Record<string, boolean>;
  deskDone: boolean;
  notes: string;
  dayCompleted: boolean;
  updatedAt: string;
}

export interface StorageState {
  logs: Record<string, DateLog>; // key: YYYY-MM-DD
  lastWeights: Record<string, { weight: string; date: string }>; // key: exerciseId
  sundayScenarios: Record<string, SundayScenario>; // key: Sunday YYYY-MM-DD
}

const STORAGE_KEY = 'des_gym_routine_v1';

const EMPTY_LOG: DateLog = {
  completedSets: {},
  weights: {},
  checklist: {},
  deskDone: false,
  notes: '',
  dayCompleted: false,
  updatedAt: '',
};

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDayIdFromDate(date: Date): DayId {
  // JS getDay(): 0 = Sun, 1 = Mon .. 6 = Sat
  const jsDay = date.getDay();
  const idx = jsDay === 0 ? 6 : jsDay - 1;
  return WEEKLY_ROUTINE[idx].id;
}

export function getMondayOfWeek(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const jsDay = d.getDay();
  const diff = jsDay === 0 ? -6 : 1 - jsDay;
  d.setDate(d.getDate() + diff);
  return d;
}

export function getWeekDates(anchorDate: Date): Date[] {
  const monday = getMondayOfWeek(anchorDate);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export function getPrecedingSundayKey(date: Date): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const jsDay = d.getDay(); // 0 = Sun, 1 = Mon .. 6 = Sat
  if (jsDay !== 0) {
    d.setDate(d.getDate() - jsDay);
  }
  return toDateKey(d);
}

function loadInitialState(): StorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { logs: {}, lastWeights: {}, sundayScenarios: {} };
    const parsed = JSON.parse(raw) as Partial<StorageState>;
    return {
      logs: parsed.logs ?? {},
      lastWeights: parsed.lastWeights ?? {},
      sundayScenarios: parsed.sundayScenarios ?? {},
    };
  } catch {
    return { logs: {}, lastWeights: {}, sundayScenarios: {} };
  }
}

export function useWorkoutStorage() {
  const [state, setState] = useState<StorageState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const getLog = useCallback(
    (dateKey: string): DateLog => {
      return state.logs[dateKey] ?? EMPTY_LOG;
    },
    [state.logs]
  );

  const toggleSet = useCallback(
    (dateKey: string, exerciseId: string, setIndex: number, totalSets: number) => {
      setState((prev) => {
        const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
        const existingArr =
          current.completedSets[exerciseId] ?? Array(totalSets).fill(false);
        const nextArr = Array.from({ length: totalSets }, (_, i) =>
          i === setIndex ? !existingArr[i] : Boolean(existingArr[i])
        );
        return {
          ...prev,
          logs: {
            ...prev.logs,
            [dateKey]: {
              ...current,
              completedSets: {
                ...current.completedSets,
                [exerciseId]: nextArr,
              },
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const toggleAllSets = useCallback(
    (dateKey: string, exerciseId: string, totalSets: number) => {
      setState((prev) => {
        const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
        const existingArr =
          current.completedSets[exerciseId] ?? Array(totalSets).fill(false);
        const allDone = existingArr.length === totalSets && existingArr.every(Boolean);
        const nextArr = Array(totalSets).fill(!allDone);
        return {
          ...prev,
          logs: {
            ...prev.logs,
            [dateKey]: {
              ...current,
              completedSets: {
                ...current.completedSets,
                [exerciseId]: nextArr,
              },
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const setWeight = useCallback(
    (dateKey: string, exerciseId: string, weight: string) => {
      setState((prev) => {
        const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
        const nextLastWeights = { ...prev.lastWeights };
        if (weight.trim()) {
          nextLastWeights[exerciseId] = { weight: weight.trim(), date: dateKey };
        }
        return {
          ...prev,
          lastWeights: nextLastWeights,
          logs: {
            ...prev.logs,
            [dateKey]: {
              ...current,
              weights: {
                ...current.weights,
                [exerciseId]: weight,
              },
              updatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    []
  );

  const toggleChecklistItem = useCallback((dateKey: string, itemId: string) => {
    setState((prev) => {
      const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateKey]: {
            ...current,
            checklist: {
              ...current.checklist,
              [itemId]: !current.checklist[itemId],
            },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const toggleDeskDone = useCallback((dateKey: string) => {
    setState((prev) => {
      const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateKey]: {
            ...current,
            deskDone: !current.deskDone,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const setNotes = useCallback((dateKey: string, notes: string) => {
    setState((prev) => {
      const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateKey]: {
            ...current,
            notes,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const toggleDayCompleted = useCallback((dateKey: string) => {
    setState((prev) => {
      const current = prev.logs[dateKey] ?? { ...EMPTY_LOG };
      return {
        ...prev,
        logs: {
          ...prev.logs,
          [dateKey]: {
            ...current,
            dayCompleted: !current.dayCompleted,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });
  }, []);

  const getSundayScenario = useCallback(
    (sundayKey: string): SundayScenario => {
      return state.sundayScenarios[sundayKey] ?? 'match';
    },
    [state.sundayScenarios]
  );

  const setSundayScenario = useCallback((sundayKey: string, scenario: SundayScenario) => {
    setState((prev) => ({
      ...prev,
      sundayScenarios: {
        ...prev.sundayScenarios,
        [sundayKey]: scenario,
      },
    }));
  }, []);

  const clearAllData = useCallback(() => {
    setState({ logs: {}, lastWeights: {}, sundayScenarios: {} });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rutina-gym-backup-${toDateKey(new Date())}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  return {
    state,
    getLog,
    getSundayScenario,
    setSundayScenario,
    toggleSet,
    toggleAllSets,
    setWeight,
    toggleChecklistItem,
    toggleDeskDone,
    setNotes,
    toggleDayCompleted,
    clearAllData,
    exportBackup,
  };
}
