import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import NotificationItem from './notifications/NotificationItem';
import DropdownNotifications from './DropdownNotifications';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const unreadNotification = {
  id: 1,
  icon: '📣',
  title: 'Edit your information in a swipe',
  description: 'Sint occaecat cupidatat non proident.',
  timestamp: 'Feb 12, 2024',
  read: false,
};

const readNotification = {
  ...unreadNotification,
  id: 2,
  read: true,
};

const renderItem = (notification, onRead = vi.fn()) =>
  render(
    <MemoryRouter>
      <ul>
        <NotificationItem notification={notification} onRead={onRead} />
      </ul>
    </MemoryRouter>
  );

// Mocking the Transition wrapper so the dropdown panel is always visible in tests
vi.mock('../utils/Transition', () => ({
  default: ({ show, children }) => (show ? <>{children}</> : null),
}));

const renderDropdown = () =>
  render(
    <MemoryRouter>
      <DropdownNotifications align="right" />
    </MemoryRouter>
  );

const openDropdown = async (user) => {
  const button = screen.getByRole('button', { name: /notifications/i });
  await user.click(button);
};

// ---------------------------------------------------------------------------
// NotificationItem — content rendering
// ---------------------------------------------------------------------------

describe('NotificationItem — content rendering', () => {
  it('renders the notification icon', () => {
    renderItem(unreadNotification);
    expect(screen.getByText(/📣/)).toBeInTheDocument();
  });

  it('renders the notification title', () => {
    renderItem(unreadNotification);
    expect(screen.getByText(unreadNotification.title)).toBeInTheDocument();
  });

  it('renders the notification description', () => {
    renderItem(unreadNotification);
    // Description is a text node inside a span that also contains child elements,
    // so use a regex to match partial text content
    expect(screen.getByText(/Sint occaecat cupidatat non proident/)).toBeInTheDocument();
  });

  it('renders the timestamp', () => {
    renderItem(unreadNotification);
    expect(screen.getByText('Feb 12, 2024')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// NotificationItem — unread state
// ---------------------------------------------------------------------------

describe('NotificationItem — unread state', () => {
  it('applies violet highlight background when unread', () => {
    renderItem(unreadNotification);
    const link = screen.getByRole('link');
    expect(link.className).toContain('bg-violet-50');
  });

  it('shows the unread dot indicator when unread', () => {
    renderItem(unreadNotification);
    // The dot is a presentational span with no text — locate by its bg class
    const dot = document.querySelector('.bg-violet-500.rounded-full');
    expect(dot).toBeInTheDocument();
  });

  it('calls onRead with the notification id when clicked', async () => {
    const onRead = vi.fn();
    renderItem(unreadNotification, onRead);
    await userEvent.click(screen.getByRole('link'));
    expect(onRead).toHaveBeenCalledOnce();
    expect(onRead).toHaveBeenCalledWith(unreadNotification.id);
  });
});

// ---------------------------------------------------------------------------
// NotificationItem — read state
// ---------------------------------------------------------------------------

describe('NotificationItem — read state', () => {
  it('does not apply violet highlight background when read', () => {
    renderItem(readNotification);
    const link = screen.getByRole('link');
    expect(link.className).not.toContain('bg-violet-50');
  });

  it('does not show the unread dot indicator when read', () => {
    renderItem(readNotification);
    const dot = document.querySelector('.bg-violet-500.rounded-full');
    expect(dot).not.toBeInTheDocument();
  });

  it('still calls onRead when a read notification is clicked', async () => {
    const onRead = vi.fn();
    renderItem(readNotification, onRead);
    await userEvent.click(screen.getByRole('link'));
    expect(onRead).toHaveBeenCalledOnce();
    expect(onRead).toHaveBeenCalledWith(readNotification.id);
  });
});

// ---------------------------------------------------------------------------
// DropdownNotifications — badge count display
// ---------------------------------------------------------------------------

describe('DropdownNotifications — badge count display', () => {
  beforeEach(() => {
    // Reset module state between tests so initialNotifications is fresh
    vi.resetModules();
  });

  it('shows the badge when there are unread notifications', () => {
    renderDropdown();
    // All 3 seed notifications start as unread → badge should be visible
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('badge displays the exact unread count', () => {
    renderDropdown();
    const badge = screen.getByText('3');
    expect(badge).toBeInTheDocument();
  });

  it('badge is inside the red badge container', () => {
    renderDropdown();
    const badge = screen.getByText('3');
    const badgeContainer = badge.closest('div');
    expect(badgeContainer.className).toContain('bg-red-500');
    expect(badgeContainer.className).toContain('rounded-full');
  });

  it('badge shows "9+" when unread count exceeds 9', async () => {
    const user = userEvent.setup();
    // Render with a custom hook mock supplying 10 unread items
    vi.doMock('./notifications/useNotifications', () => ({
      default: () => ({
        notifications: Array.from({ length: 10 }, (_, i) => ({
          id: i + 1,
          icon: '📣',
          title: `Notification ${i + 1}`,
          description: 'desc',
          timestamp: 'Jan 1, 2024',
          read: false,
        })),
        unreadCount: 10,
        markAsRead: vi.fn(),
      }),
    }));
    const { default: DropdownNotificationsOverride } = await import('./DropdownNotifications');
    render(
      <MemoryRouter>
        <DropdownNotificationsOverride align="right" />
      </MemoryRouter>
    );
    expect(screen.getByText('9+')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// DropdownNotifications — badge interaction (mark as read)
// ---------------------------------------------------------------------------

describe('DropdownNotifications — badge count after marking notifications as read', () => {
  it('badge count decrements by 1 after clicking an unread notification', async () => {
    const user = userEvent.setup();
    renderDropdown();

    expect(screen.getByText('3')).toBeInTheDocument();

    await openDropdown(user);

    const links = screen.getAllByRole('link');
    await user.click(links[0]);

    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('badge count decrements correctly after clicking two unread notifications', async () => {
    const user = userEvent.setup();
    renderDropdown();

    await openDropdown(user);
    const firstLinks = screen.getAllByRole('link');
    await user.click(firstLinks[0]);

    await openDropdown(user);
    const secondLinks = screen.getAllByRole('link');
    await user.click(secondLinks[1]);

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('badge disappears entirely when all notifications are marked as read', async () => {
    const user = userEvent.setup();
    renderDropdown();

    for (let i = 0; i < 3; i++) {
      await openDropdown(user);
      // Always click the first still-unread notification (identified by its highlight class)
      const unreadLink = document.querySelector('a.bg-violet-50');
      await user.click(unreadLink);
    }

    const badge = screen.queryByText(/^\d+$|^9\+$/);
    expect(badge).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// DropdownNotifications — red dot per notification item
// ---------------------------------------------------------------------------

describe('DropdownNotifications — red dot only for unread notifications', () => {
  it('shows violet dot for every unread notification in the list', async () => {
    const user = userEvent.setup();
    renderDropdown();
    await openDropdown(user);

    const dots = document.querySelectorAll('.bg-violet-500.rounded-full');
    // All 3 seed notifications are unread
    expect(dots).toHaveLength(3);
  });

  it('removes the dot from a notification after it is marked as read', async () => {
    const user = userEvent.setup();
    renderDropdown();
    await openDropdown(user);

    const linksBefore = screen.getAllByRole('link');
    await user.click(linksBefore[0]);

    await openDropdown(user);
    const dots = document.querySelectorAll('.bg-violet-500.rounded-full');
    expect(dots).toHaveLength(2);
  });

  it('shows no dots when all notifications are read', async () => {
    const user = userEvent.setup();
    renderDropdown();

    for (let i = 0; i < 3; i++) {
      await openDropdown(user);
      // Always click the first still-unread notification (identified by its highlight class)
      const unreadLink = document.querySelector('a.bg-violet-50');
      await user.click(unreadLink);
    }

    await openDropdown(user);
    const dots = document.querySelectorAll('.bg-violet-500.rounded-full');
    expect(dots).toHaveLength(0);
  });

  it('unread notification has highlight background; read one does not', async () => {
    const user = userEvent.setup();
    renderDropdown();
    await openDropdown(user);

    // Mark first notification as read
    const linksBefore = screen.getAllByRole('link');
    await user.click(linksBefore[0]);

    await openDropdown(user);
    const links = screen.getAllByRole('link');

    // First item is now read — no highlight
    expect(links[0].className).not.toContain('bg-violet-50');
    // Remaining items are still unread — highlight present
    expect(links[1].className).toContain('bg-violet-50');
    expect(links[2].className).toContain('bg-violet-50');
  });
});
