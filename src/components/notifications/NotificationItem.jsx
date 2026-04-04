import React from 'react';
import { Link } from 'react-router-dom';

function NotificationItem({ notification, onRead }) {
  return (
    <li className="border-b border-gray-200 dark:border-gray-700/60 last:border-0">
      <Link
        className={`block py-2 px-4 hover:bg-gray-50 dark:hover:bg-gray-700/20 ${!notification.read ? 'bg-violet-50 dark:bg-violet-900/20' : ''}`}
        to="#0"
        onClick={() => onRead(notification.id)}
      >
        <span className="block text-sm mb-2">
          {notification.icon}{' '}
          <span className="font-medium text-gray-800 dark:text-gray-100">{notification.title}</span>{' '}
          {notification.description}
        </span>
        <div className="flex items-center justify-between">
          <span className="block text-xs font-medium text-gray-400 dark:text-gray-500">{notification.timestamp}</span>
          {!notification.read && (
            <span className="w-2 h-2 rounded-full bg-violet-500 shrink-0"></span>
          )}
        </div>
      </Link>
    </li>
  );
}

export default NotificationItem;
