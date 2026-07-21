import { afterEach, test, vi } from 'vitest';
import { expect } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { screen } from '@testing-library/react';
import { StatusbarItem } from './statusbarItem';
import { GoCheckCircleFill } from 'react-icons/go';
import { Theme } from '@radix-ui/themes';

const onClickMock = vi.fn();
const Title = 'Project X';
const Description = 'container provider'; // just any example description.

const props = {
  icon: GoCheckCircleFill,
  title: Title,
  description: Description,
};

afterEach(() => {
  cleanup();
});

test('shows spinner instead of icon when loading', () => {
  render(
    <Theme>
      <StatusbarItem {...props} loading={true} disabled={false} active={false} onClick={onClickMock} />
    </Theme>,
  );

  const button = screen.getByRole('button', { name: Title });
  const spinner = screen.getByTestId('spinner');

  expect(button).toBeInTheDocument();
  expect(spinner).toBeInTheDocument();
});

test('disabled prop applies disabled state', async () => {
  render(
    <Theme>
      <StatusbarItem {...props} loading={false} disabled={true} active={false} onClick={onClickMock} />
    </Theme>,
  );

  const button = screen.getByRole('button', { name: Title });

  expect(button).toBeInTheDocument();
  expect(button).toHaveClass('bg-gray-600');
  expect(button).not.toHaveClass('hover:bg-(--gray-a7) hover:text-(--gray-12)');
});

test('active prop applies active state', async () => {
  render(
    <Theme>
      <StatusbarItem {...props} loading={false} disabled={false} active={true} onClick={onClickMock} />
    </Theme>,
  );

  const button = screen.getByRole('button', { name: Title });

  expect(button).toBeInTheDocument();
  expect(button).toHaveClass('bg-(--indigo-9) text-white');
  expect(button).not.toHaveClass('hover:bg-(--gray-a7) hover:text-(--gray-12)');
});
