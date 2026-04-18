import { Notification, NotificationType } from "@/types/notification";

const notificationTypes: NotificationType[] = ["system", "message", "task", "payment"];

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "system",
    title: "Piter Joined the Team!",
    subTitle: "Congratulate him",
    image: "/images/user/user-15.png",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    id: "2",
    type: "message",
    title: "New message",
    subTitle: "Devid sent a new message",
    image: "/images/user/user-03.png",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
  },
  {
    id: "3",
    type: "payment",
    title: "New Payment received",
    subTitle: "Check your earnings",
    image: "/images/user/user-26.png",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "4",
    type: "task",
    title: "Jolly completed tasks",
    subTitle: "Assign new task",
    image: "/images/user/user-28.png",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60),
    readAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "5",
    type: "system",
    title: "Roman Joined the Team!",
    subTitle: "Congratulate him",
    image: "/images/user/user-27.png",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    readAt: new Date(Date.now() - 1000 * 60 * 60),
  },
];

class NotificationService {
  private static shouldFail = false;
  private static delay = 1000;

  static setShouldFail(value: boolean) {
    this.shouldFail = value;
  }

  static setDelay(ms: number) {
    this.delay = ms;
  }

  private static async wait() {
    return new Promise((resolve) => setTimeout(resolve, this.delay));
  }

  static async getNotifications(): Promise<Notification[]> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to fetch notifications. Please try again.");
    }
    return [...mockNotifications];
  }

  static async getUnreadCount(): Promise<number> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to fetch unread count.");
    }
    return mockNotifications.filter((n) => n.status === "unread").length;
  }

  static async markAsRead(id: string): Promise<Notification> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to mark as read.");
    }
    const notification = mockNotifications.find((n) => n.id === id);
    if (notification) {
      notification.status = "read";
      notification.readAt = new Date();
      return { ...notification };
    }
    throw new Error("Notification not found.");
  }

  static async markAllAsRead(): Promise<Notification[]> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to mark all as read.");
    }
    mockNotifications.forEach((n) => {
      if (n.status === "unread") {
        n.status = "read";
        n.readAt = new Date();
      }
    });
    return [...mockNotifications];
  }

  static async deleteNotification(id: string): Promise<void> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to delete notification.");
    }
    const index = mockNotifications.findIndex((n) => n.id === id);
    if (index > -1) {
      mockNotifications.splice(index, 1);
    }
  }

  static async clearAll(): Promise<void> {
    await this.wait();
    if (this.shouldFail) {
      throw new Error("Failed to clear all notifications.");
    }
    mockNotifications.length = 0;
  }
}

export { NotificationService };
