"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaBell, FaCheck, FaTrash, FaHome, FaHeart, FaComment } from "react-icons/fa";

interface Notification {
  id: number;
  type: "like" | "comment" | "new" | "system";
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: "like",
      title: "Yangi yoqtirish",
      message: "Sizning e'loningizni kimdir yoqtirdi",
      time: "5 daqiqa oldin",
      isRead: false,
    },
    {
      id: 2,
      type: "comment",
      title: "Yangi izoh",
      message: "E'loningizga yangi izoh qoldirildi",
      time: "1 soat oldin",
      isRead: false,
    },
    {
      id: 3,
      type: "new",
      title: "Yangi e'lon",
      message: "Sizning hududingizda yangi yotoqxona e'loni",
      time: "2 soat oldin",
      isRead: true,
    },
    {
      id: 4,
      type: "system",
      title: "Tizim xabari",
      message: "Profilingizni to&apos;ldiring va ko&apos;proq imkoniyatlardan foydalaning",
      time: "1 kun oldin",
      isRead: true,
    },
  ]);

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notif) => ({ ...notif, isRead: true }))
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "like":
        return <FaHeart className="text-red-500" />;
      case "comment":
        return <FaComment className="text-mainColor" />;
      case "new":
        return <FaHome className="text-green-500" />;
      default:
        return <FaBell className="text-mainColor/60" />;
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="container mx-auto py-10 px-4 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 animate-slide-in-left">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 text-mainColor">
              <FaBell className="text-mainColor animate-bounce" />
              Bildirishnomalar
            </h1>
            {unreadCount > 0 && (
              <p className="text-muted-foreground mt-2">
                {unreadCount} ta o&apos;qilmagan xabar
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              onClick={markAllAsRead}
              variant="outline"
              className="flex items-center gap-2"
            >
              <FaCheck /> Barchasini o&apos;qilgan qilish
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <Card className="p-10 text-center border-mainColor/20">
            <FaBell className="text-6xl text-mainColor/40 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">
              Bildirishnomalar yo&apos;q
            </h3>
            <p className="text-muted-foreground">
              Hozircha sizda yangi bildirishnomalar yo&apos;q
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`p-4 transition-all hover:shadow-lg hover:border-mainColor/30 ${
                  !notification.isRead ? "border-l-4 border-l-mainColor bg-mainColor/5" : "border-mainColor/10"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl mt-1">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {notification.title}
                        </h3>
                        <p className="text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          {notification.time}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {!notification.isRead && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => markAsRead(notification.id)}
                            title="O&apos;qilgan qilish"
                          >
                            <FaCheck />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteNotification(notification.id)}
                          className="text-red-500 hover:text-red-700"
                          title="O&apos;chirish"
                        >
                          <FaTrash />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
