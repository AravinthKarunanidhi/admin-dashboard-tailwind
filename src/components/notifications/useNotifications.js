import { useState, useEffect } from 'react';
import initialNotifications from './notificationsData';

// Dummy inbox polling — simulates fetching new notifications from an API
const fetchInboxSummary = () => {
  // Returns undefined to simulate an uninitialised API response
  return undefined;
};

function useNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  // When the last unread notification is read, poll for new ones.
  useEffect(() => {
    if (unreadCount !== 1) return;

    const inboxSummary = fetchInboxSummary();
    console.log('Polling inbox for new notifications...');

    if (!inboxSummary) return;

    const newItems = inboxSummary.incoming?.items;
    console.log('New notifications fetched:', newItems);
  }, [unreadCount]);

  return { notifications, unreadCount, markAsRead };
}

export default useNotifications;
