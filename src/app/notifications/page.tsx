"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotificationContext } from "@/contexts/notification-context";
import { Notification } from "@/types/notification";
import { formatMessageTime } from "@/lib/format-message-time";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

type FilterType = "all" | "unread" | "read";

export default function NotificationsPage() {
  const {
    notifications,
    loading,
    error,
    filter,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    setFilter,
    retry,
  } = useNotificationContext();

  const [activeFilter, setActiveFilter] = useState<FilterType>(filter as FilterType);

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === "unread") return n.status === "unread";
    if (activeFilter === "read") return n.status === "read";
    return true;
  });

  const handleFilterChange = (newFilter: FilterType) => {
    setActiveFilter(newFilter);
    setFilter(newFilter);
  };

  const handleMarkAsRead = async (id: string) => {
    await markAsRead(id);
  };

  const handleDelete = async (id: string) => {
    await deleteNotification(id);
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
  };

  const handleClearAll = async () => {
    await clearAll();
  };

  const handleRetry = async () => {
    await retry();
  };

  return (
    <div className="mx-auto w-full max-w-[970px]">
      <Breadcrumb pageName="Notifications" />

      <div className="rounded-[10px] bg-white shadow-1 dark:bg-gray-dark dark:shadow-card">
        <div className="border-b border-stroke px-6 py-4 dark:border-dark-3">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleFilterChange("all")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeFilter === "all"
                    ? "bg-primary text-white"
                    : "bg-gray-2 text-dark-5 hover:bg-gray-3 dark:bg-dark-2 dark:text-dark-6 dark:hover:bg-dark-3"
                )}
              >
                All
                <span className="ml-1.5 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  {notifications.length}
                </span>
              </button>
              <button
                onClick={() => handleFilterChange("unread")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeFilter === "unread"
                    ? "bg-primary text-white"
                    : "bg-gray-2 text-dark-5 hover:bg-gray-3 dark:bg-dark-2 dark:text-dark-6 dark:hover:bg-dark-3"
                )}
              >
                Unread
                {unreadCount > 0 && (
                  <span className="ml-1.5 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => handleFilterChange("read")}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                  activeFilter === "read"
                    ? "bg-primary text-white"
                    : "bg-gray-2 text-dark-5 hover:bg-gray-3 dark:bg-dark-2 dark:text-dark-6 dark:hover:bg-dark-3"
                )}
              >
                Read
                <span className="ml-1.5 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  {notifications.length - unreadCount}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors dark:border-dark-3 dark:text-dark-6 dark:hover:bg-dark-3"
                >
                  <CheckIcon className="size-4" />
                  Mark all as read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-light px-4 py-2 text-sm font-medium text-red-light hover:bg-red-light/10 transition-colors"
                >
                  <TrashIcon className="size-4" />
                  Clear all
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="divide-y divide-stroke dark:divide-dark-3">
          {loading ? (
            <div className="space-y-0">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-4 px-6 py-4">
                  <Skeleton className="size-14 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className="size-8 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <ErrorIcon className="size-16 text-red-light mb-4" />
              <h3 className="text-lg font-semibold text-dark dark:text-white mb-2">
                Failed to load notifications
              </h3>
              <p className="text-sm font-medium text-dark-5 dark:text-dark-6 mb-4">
                {error}
              </p>
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-6 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
              >
                <RefreshIcon className="size-4" />
                Retry
              </button>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <EmptyIcon className="size-16 text-gray-4 dark:text-gray-3 mb-4" />
              <h3 className="text-lg font-semibold text-dark dark:text-white mb-2">
                {activeFilter === "unread"
                  ? "No unread notifications"
                  : activeFilter === "read"
                  ? "No read notifications"
                  : "No notifications yet"}
              </h3>
              <p className="text-sm font-medium text-dark-5 dark:text-dark-6">
                {activeFilter !== "all"
                  ? "Try switching to a different filter"
                  : "You'll see notifications here when you receive them"}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={() => handleMarkAsRead(notification.id)}
                onDelete={() => handleDelete(notification.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: () => void;
  onDelete: () => void;
}

function NotificationItem({ notification, onMarkAsRead, onDelete }: NotificationItemProps) {
  const [showActions, setShowActions] = useState(false);
  const isUnread = notification.status === "unread";

  return (
    <div
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      className={cn(
        "flex items-center gap-4 px-6 py-4 transition-colors",
        isUnread ? "bg-blue-light-5 dark:bg-dark-3" : "hover:bg-gray-2 dark:hover:bg-dark-3"
      )}
    >
      <div className="relative shrink-0">
        <Image
          src={notification.image}
          className="size-14 rounded-full object-cover"
          width={200}
          height={200}
          alt="User"
        />
        {isUnread && (
          <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-white dark:border-gray-dark bg-primary" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <strong className={cn(
          "block text-sm",
          isUnread
            ? "font-semibold text-dark dark:text-white"
            : "font-medium text-dark-5 dark:text-dark-6"
        )}>
          {notification.title}
        </strong>

        <p className="truncate text-sm font-medium text-dark-5 dark:text-dark-6">
          {notification.subTitle}
        </p>

        <span className="block text-xs text-gray-4 dark:text-gray-3 mt-1">
          {formatMessageTime(notification.createdAt)}
        </span>
      </div>

      <div className={cn(
        "flex items-center gap-2 shrink-0",
        "sm:transition-opacity sm:opacity-0",
        showActions ? "sm:opacity-100" : "sm:opacity-0"
      )}>
        {isUnread && (
          <button
            onClick={onMarkAsRead}
            className="p-2.5 rounded-full hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors active:scale-95"
            aria-label="Mark as read"
            title="Mark as read"
          >
            <CheckIcon className="size-5 text-primary" />
          </button>
        )}
        <button
          onClick={onDelete}
          className="p-2.5 rounded-full hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors active:scale-95"
          aria-label="Delete notification"
          title="Delete"
        >
          <TrashIcon className="size-5 text-red-light" />
        </button>
      </div>
    </div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function TrashIcon(props: any) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function RefreshIcon(props: any) {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

function EmptyIcon(props: any) {
  return (
    <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx={12} cy={12} r={10} />
      <line x1={15} y1={9} x2={9} y2={15} />
      <line x1={9} y1={9} x2={15} y2={15} />
    </svg>
  );
}

function ErrorIcon(props: any) {
  return (
    <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx={12} cy={12} r={10} />
      <line x1={12} y1={8} x2={12} y2={12} />
      <line x1={12} y1={16} x2={12.01} y2={16} />
    </svg>
  );
}
