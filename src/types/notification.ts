export type NotificationType = "system" | "message" | "task" | "payment";

export type NotificationStatus = "unread" | "read";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  subTitle: string;
  image: string;
  status: NotificationStatus;
  createdAt: Date;
  readAt?: Date;
}

export interface NotificationState {
  notifications: Notification[];
  loading: boolean;
  error: string | null;
  filter: "all" | "unread" | "read";
}

export interface NotificationAction {
  type: "FETCH_START" | "FETCH_SUCCESS" | "FETCH_ERROR" | "MARK_AS_READ" | "MARK_ALL_AS_READ" | "DELETE_NOTIFICATION" | "CLEAR_ALL" | "SET_FILTER" | "RETRY";
  payload?: any;
}
