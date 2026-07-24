import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { Statusbar } from './statusbar';
import { StatusbarData, type Provider } from '../store/statusbar';
import { Theme } from '@radix-ui/themes';

afterEach(() => {
  cleanup();
});

test('Renders one item for each provider and status item', () => {
  const fakeIcon = ({ size }: { size: string }) => <svg data-testid="fake-icon" width={size} height={size} />;
  const fakeProviders = [
    {
      Name: 'xyz',
      State: 'active',
      Icon: fakeIcon,
    },
    {
      Name: 'wbf',
      State: 'inactive',
      Icon: fakeIcon,
    },
  ] as unknown as Provider[];

  // IMPORTANT: wrapping with theme is neccesary for tooltip.
  render(
    <Theme>
      <Statusbar providers={fakeProviders} />
    </Theme>,
  );

  // get all the buttons
  const buttons = screen.getAllByRole('button');

  // see if there length matches.
  expect(buttons).toHaveLength(fakeProviders.length + StatusbarData.length);
});

describe('Provider props are translated correctly', () => {
  const fakeIcon = ({ size }: { size: string }) => <svg data-testid="fake-icon" width={size} height={size} />;
  
  test('Loading is shown when state is connecting', () => {
    const fakeProvider = 'xyz';
    const fakeProviders = [
      {
        Name: fakeProvider,
        State: 'connecting',
        Icon: fakeIcon,
      },
    ] as unknown as Provider[];

    render(
      <Theme>
        <Statusbar providers={fakeProviders} />
      </Theme>,
    );

    const button = screen.getByRole('button', { name: fakeProvider });
    const spinner = screen.getByTestId('spinner');

    expect(spinner).toBeInTheDocument();
    expect(button).toBeInTheDocument();
    expect(button).toContainElement(spinner);
  });

  test('Disabled is shown when state is inactive', () => {
    const fakeProvider = 'xyz';
    const fakeProviders = [
      {
        Name: fakeProvider,
        State: 'inactive',
        Icon: fakeIcon,
      },
    ] as unknown as Provider[];

    render(
      <Theme>
        <Statusbar providers={fakeProviders} />
      </Theme>,
    );

    const button = screen.getByRole('button', { name: fakeProvider });

    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test('Active is shown when state is active', () => {
    const fakeProvider = 'xyz';
    const fakeProviders = [
      {
        Name: fakeProvider,
        State: 'active',
        Icon: fakeIcon,
      },
    ] as unknown as Provider[];

    render(
      <Theme>
        <Statusbar providers={fakeProviders} />
      </Theme>,
    );

    const button = screen.getByRole('button', { name: fakeProvider });

    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });
});
