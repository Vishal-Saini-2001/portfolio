import { fireEvent, render, screen, within } from '@testing-library/react';
import Project from './Project';

describe('Project showcase section', () => {
  test('renders all projects and category tabs by default', () => {
    render(<Project />);

    expect(screen.getByRole('tab', { name: /All Projects/i })).toHaveAttribute(
      'aria-selected',
      'true'
    );
    expect(
      screen.getByRole('tab', { name: /Tools & Web Products/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('tab', { name: /Personal Projects/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('tab', { name: /Client Work/i })
    ).toBeInTheDocument();

    expect(screen.getByText('AI Agents Arena')).toBeInTheDocument();
    expect(
      screen.getByText('Random Canada Number Generator')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Share Incentive Plan Calculator')
    ).toBeInTheDocument();
    expect(screen.getByText('ADS Detailing Studio')).toBeInTheDocument();
    expect(screen.getByText('Yamuna Holidays')).toBeInTheDocument();
  });

  test('filters projects accurately across all three categories', () => {
    render(<Project />);

    fireEvent.click(
      screen.getByRole('tab', { name: /Tools & Web Products/i })
    );
    expect(screen.getByText('AI Agents Arena')).toBeInTheDocument();
    expect(
      screen.getByText('Random Canada Number Generator')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Share Incentive Plan Calculator')
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Helpdesk – Support Ticket Management System')
    ).not.toBeInTheDocument();
    expect(screen.queryByText('ADS Detailing Studio')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Personal Projects/i }));
    expect(
      screen.getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(screen.queryByText('AI Agents Arena')).not.toBeInTheDocument();
    expect(screen.queryByText('Yamuna Holidays')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Client Work/i }));
    expect(screen.getByText('ADS Detailing Studio')).toBeInTheDocument();
    expect(screen.getByText('Yamuna Holidays')).toBeInTheDocument();
    expect(screen.queryByText('AI Agents Arena')).not.toBeInTheDocument();
  });

  test('external live links open safely in a new tab with exact URLs', () => {
    render(<Project />);

    const expectedLinks = [
      {
        name: /Visit live website for AI Agents Arena/i,
        href: 'https://aiagentsarena.com/',
      },
      {
        name: /Visit live website for Random Canada Number Generator/i,
        href: 'https://randomcanadanumber.com/',
      },
      {
        name: /Visit live website for Helpdesk – Support Ticket Management System/i,
        href: 'https://support-ticket-management-system-hazel.vercel.app',
      },
      {
        name: /Visit live website for Share Incentive Plan Calculator/i,
        href: 'https://shareincentivecalculator.com',
      },
      {
        name: /Visit live website for ADS Detailing Studio/i,
        href: 'https://adsdetailingstudio.com/',
      },
      {
        name: /Visit live website for Yamuna Holidays/i,
        href: 'https://yamunaholidays.com/',
      },
    ];

    expectedLinks.forEach(({ name, href }) => {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  test('opens project details modal and closes on Escape or button click', () => {
    render(<Project />);

    const helpdeskCard = screen
      .getByText('Helpdesk – Support Ticket Management System')
      .closest('article');
    fireEvent.click(within(helpdeskCard).getByRole('button', { name: /View Details/i }));

    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(within(dialog).getByText('Overview')).toBeInTheDocument();
    expect(within(dialog).getByText('Problem & Purpose')).toBeInTheDocument();
    expect(within(dialog).getByText('My Contribution')).toBeInTheDocument();
    expect(within(dialog).getByText('Key Features')).toBeInTheDocument();
    expect(within(dialog).getByText('Technology Stack')).toBeInTheDocument();
    expect(within(dialog).getByText('Supertest')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(within(helpdeskCard).getByRole('button', { name: /View Details/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('renders fallback placeholder when a project image fails to load', () => {
    render(<Project />);

    const aiImage = screen.getByAltText(
      /AI Agents Arena interactive AI Agent Cost Calculator interface/i
    );
    fireEvent.error(aiImage);

    expect(screen.getByLabelText('AI Agents Arena')).toBeInTheDocument();
  });
});
