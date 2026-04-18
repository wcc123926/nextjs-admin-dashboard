"use client";

import { Notification, NotificationState } from "@/types/notification";
import { NotificationService } from "@/services/notification.service";
import { createContext, useContext, useReducer, useEffect, type PropsWithChildren } from "react";

type NotificationContextType = NotificationState & {
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
  setFilter: (filter: "all" | "unread" | "read") => void;
  retry: () => Promise<void>;
  unreadCount: number;
};

const initialState: NotificationState = {
  notifications: [],
  loading: true,
  error: null,
  filter: "all",
};

type NotificationAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Notification[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "MARK_AS_READ"; payload: string }
  | { type: "MARK_ALL_AS_READ" }
  | { type: "DELETE_NOTIFICATION"; payload: string }
  | { type: "CLEAR_ALL" }
  | { type: "SET_FILTER"; payload: "all" | "unread" | "read" }
  | { type: "RETRY" };

function notificationReducer(state: NotificationState, action: NotificationAction): NotificationState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, error: null, notifications: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "MARK_AS_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload ? { ...n, status: "read" as const, readAt: new Date() } : n
        ),
      };
    case "MARK_ALL_AS_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.status === "unread" ? { ...n, status: "read" as const, readAt: new Date() } : n
        ),
      };
    case "DELETE_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter((n) => n.id !== action.payload),
      };
    case "CLEAR_ALL":
      return { ...state, notifications: [] };
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "RETRY":
      return { ...state, loading: true, error: null };
    default:
      return state;
  }
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export function NotificationProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const unreadCount = state.notifications.filter((n) => n.status === "unread").length;

  const fetchNotifications = async () => {
    dispatch({ type: "FETCH_START" });
    try {
      const notifications = await NotificationService.getNotifications();
      dispatch({ type: "FETCH_SUCCESS", payload: notifications });
    } catch (error) {
      dispatch({ type: "FETCH_ERROR", payload: error instanceof Error ? error.message : "Failed to fetch notifications" });
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await NotificationService.markAsRead(id);
      dispatch({ type: "MARK_AS_READ", payload: id });
    } catch (error) {
      console.error("Failed to mark as read:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await NotificationService.markAllAsRead();
      dispatch({ type: "MARK_ALL_AS_READ" });
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await NotificationService.deleteNotification(id);
      dispatch({ type: "DELETE_NOTIFICATION", payload: id });
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  const clearAll = async () => {
    try {
      await NotificationService.clearAll();
      dispatch({ type: "CLEAR_ALL" });
    } catch (error) {
      console.error("Failed to clear all notifications:", error);
    }
  };

  const setFilter = (filter: "all" | "unread" | "read") => {
    dispatch({ type: "SET_FILTER", payload: filter });
  };

  const retry = async () => {
    dispatch({ type: "RETRY" });
    await fetchNotifications();
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        ...state,
        fetchNotifications,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAll,
        setFilter,
        retry,
        unreadCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotificationContext() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotificationContext must be used within a NotificationProvider");
  }
  return context;
}
