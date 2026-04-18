"use client";

import {
  Dropdown,
  DropdownContent,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNotificationContext } from "@/contexts/notification-context";
import { cn } from "@/lib/utils";
import { formatMessageTime } from "@/lib/format-message-time";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BellIcon, CheckIcon, TrashIcon, RefreshIcon, EmptyIcon, ErrorIcon } from "./icons";
import { Notification } from "@/types/notification";

export function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();
  const {
    notifications,
    loading,
    error,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    retry,
  } = useNotificationContext();

  const filteredNotifications = notifications.slice(0, 5);

  const handleMarkAsRead = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    await markAsRead(id);
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    await deleteNotification(id);
  };

  const handleMarkAllAsRead = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await markAllAsRead();
  };

  const handleRetry = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await retry();
  };

  return (
    <Dropdown
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <DropdownTrigger
        className="grid size-12 place-items-center rounded-full border bg-gray-2 text-dark outline-none hover:text-primary focus-visible:border-primary focus-visible:text-primary dark:border-dark-4 dark:bg-dark-3 dark:text-white dark:focus-visible:border-primary"
        aria-label="View Notifications"
      >
        <span className="relative">
          <BellIcon />
          {unreadCount > 0 && (
            <span
              className={cn(
                "absolute -right-1 -top-1 z-1 flex min-w-[18px] items-center justify-center rounded-full bg-red-light px-1 text-xs font-medium text-white ring-2 ring-gray-2 dark:ring-dark-3",
              )}
            >
              {unreadCount > 9 ? "9+" : unreadCount}
              <span className="absolute inset-0 -z-1 animate-ping rounded-full bg-red-light opacity-75" />
            </span>
          )}
        </span>
      </DropdownTrigger>

      <DropdownContent
        align={isMobile ? "end" : "center"}
        className="border border-stroke bg-white shadow-md dark:border-dark-3 dark:bg-gray-dark min-[350px]:min-w-[20rem]"
      >
        <div className="flex items-center justify-between px-3.5 py-3 border-b border-stroke dark:border-dark-3">
          <span className="text-lg font-medium text-dark dark:text-white">
            Notifications
          </span>
          {unreadCount > 0 && (
            <span className="rounded-md bg-primary px-[9px] py-0.5 text-xs font-medium text-white">
              {unreadCount} new
            </span>
          )}
        </div>

        <div className="max-h-[23rem] overflow-y-auto">
          {loading ? (
            <div className="space-y-1.5 px-3.5 py-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 rounded-lg px-2 py-1.5">
                  <Skeleton className="size-14 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center px-3.5 py-8 text-center">
              <ErrorIcon className="size-12 text-red-light mb-3" />
              <p className="text-sm font-medium text-dark-5 dark:text-dark-6 mb-2">
                {error}
              </p>
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                <RefreshIcon className="size-4" />
                Retry
              </button>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-3.5 py-8 text-center">
              <EmptyIcon className="size-12 text-gray-4 dark:text-gray-3 mb-3" />
              <p className="text-sm font-medium text-dark-5 dark:text-dark-6">
                No notifications yet
              </p>
            </div>
          ) : (
            <ul className="space-y-1.5 px-3.5 py-3">
              {filteredNotifications.map((item) => (
                <NotificationItem
                  key={item.id}
                  notification={item}
                  onMarkAsRead={(e) => handleMarkAsRead(e, item.id)}
                  onDelete={(e) => handleDelete(e, item.id)}
                />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-stroke dark:border-dark-3 px-3.5 py-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                <CheckIcon className="size-4" />
                Mark all as read
              </button>
            )}
            <Link
              href="/notifications"
              onClick={() => setIsOpen(false)}
              className={cn(
                "block rounded-lg border border-primary p-2 text-center text-sm font-medium tracking-wide text-primary outline-none transition-colors hover:bg-blue-light-5 focus:bg-blue-light-5 focus:text-primary focus-visible:border-primary dark:border-dark-3 dark:text-dark-6 dark:hover:border-dark-5 dark:hover:bg-dark-3 dark:hover:text-dark-7 dark:focus-visible:border-dark-5 dark:focus-visible:bg-dark-3 dark:focus-visible:text-dark-7",
                unreadCount > 0 ? "sm:w-auto" : "w-full"
              )}
            >
              See all notifications
            </Link>
          </div>
        </div>
      </DropdownContent>
    </Dropdown>
  );
}

interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (e: React.MouseEvent) => void;
  onDelete: (e: React.MouseEvent) => void;
}

function NotificationItem({ notification, onMarkAsRead, onDelete }: NotificationItemProps) {
  const [showActions, setShowActions] = useState(false);
  const isUnread = notification.status === "unread";

  return (
    <li
      key={notification.id}
      role="menuitem"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div
        className={cn(
          "flex items-center gap-4 rounded-lg px-2 py-1.5 outline-none transition-colors",
          isUnread
            ? "bg-blue-light-5 dark:bg-dark-3 hover:bg-blue-light-10 dark:hover:bg-dark-4"
            : "hover:bg-gray-2 dark:hover:bg-dark-3"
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
            "block text-sm truncate",
            isUnread
              ? "font-semibold text-dark dark:text-white"
              : "font-medium text-dark-5 dark:text-dark-6"
          )}>
            {notification.title}
          </strong>

          <span className="truncate text-sm font-medium text-dark-5 dark:text-dark-6">
            {notification.subTitle}
          </span>

          <span className="block text-xs text-gray-4 dark:text-gray-3 mt-0.5">
            {formatMessageTime(notification.createdAt)}
          </span>
        </div>

        <div className={cn(
          "flex items-center gap-1.5 shrink-0",
          "sm:transition-opacity sm:opacity-0",
          showActions ? "sm:opacity-100" : "sm:opacity-0"
        )}>
          {isUnread && (
            <button
              onClick={onMarkAsRead}
              className="p-2 rounded-full hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors active:scale-95"
              aria-label="Mark as read"
              title="Mark as read"
            >
              <CheckIcon className="size-5 text-primary" />
            </button>
          )}
          <button
            onClick={onDelete}
            className="p-2 rounded-full hover:bg-gray-2 dark:hover:bg-dark-3 transition-colors active:scale-95"
            aria-label="Delete notification"
            title="Delete"
          >
            <TrashIcon className="size-5 text-red-light" />
          </button>
        </div>
      </div>
    </li>
  );
}
