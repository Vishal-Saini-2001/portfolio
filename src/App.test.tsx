import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderWithRoute = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>
  );

describe('Redesigned Project-First Developer Portfolio', () => {
  beforeEach(() => {
    window.scrollTo = jest.fn();
  });

  test('renders compact identity header, Shipped Work heading, and all 7 projects', () => {
    renderWithRoute('/');

    expect(
      screen.getByRole('heading', { name: 'Shipped Work' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('Vishal Saini').length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/Frontend Developer \/ Software Developer/i).length
    ).toBeGreaterThan(0);
    expect(screen.getByText('1+ Year Industry Experience')).toBeInTheDocument();
    expect(
      screen.getAllByText('Available for Immediate Joining').length
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(
        'B.Tech in Computer Science and Engineering, COER University'
      )
    ).toBeInTheDocument();
    expect(screen.queryByText(/XenonStack/i)).not.toBeInTheDocument();

    expect(
      screen.getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(screen.getByText('AI Agents Arena')).toBeInTheDocument();
    expect(
      screen.getByText('Atlas Contacts — Relationship & Pipeline Workspace')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Share Incentive Plan Calculator')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Random Canada Number Generator')
    ).toBeInTheDocument();
    expect(screen.getByText('ADS Detailing Studio')).toBeInTheDocument();
    expect(screen.getByText('Yamuna Holidays')).toBeInTheDocument();
  });

  test('filters projects across all categories and supports search with reset', () => {
    renderWithRoute('/');

    expect(
      screen.queryByRole('tab', { name: /Web Applications/i })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /SaaS \/ Products/i }));
    expect(
      screen.getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Atlas Contacts — Relationship & Pipeline Workspace')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Share Incentive Plan Calculator')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Random Canada Number Generator')
    ).toBeInTheDocument();
    expect(screen.queryByText('AI Agents Arena')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /AI Projects/i }));
    expect(screen.getByText('AI Agents Arena')).toBeInTheDocument();
    expect(
      screen.queryByText('Helpdesk – Support Ticket Management System')
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Client Projects/i }));
    expect(screen.getByText('ADS Detailing Studio')).toBeInTheDocument();
    expect(screen.getByText('Yamuna Holidays')).toBeInTheDocument();
    expect(screen.queryByText('AI Agents Arena')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /All Projects/i }));

    const searchInput = screen.getByRole('searchbox', {
      name: /Search projects/i,
    });
    fireEvent.change(searchInput, { target: { value: 'MongoDB' } });
    expect(
      screen.getByText('Helpdesk – Support Ticket Management System')
    ).toBeInTheDocument();
    expect(screen.queryByText('Yamuna Holidays')).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'nonexistent-xyz' } });
    expect(screen.getByText('No matching projects found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset Filters/i }));
    expect(screen.getByText('Yamuna Holidays')).toBeInTheDocument();
  });

  test('opens profile popover with professional details and closes on Escape', () => {
    renderWithRoute('/');

    const profileBtn = screen.getByRole('button', { name: /Profile/i });
    fireEvent.click(profileBtn);

    const dialog = screen.getByRole('dialog', {
      name: /Developer profile overview/i,
    });
    expect(dialog).toBeInTheDocument();
    expect(
      within(dialog).getByText(/1 Year 3 Months/i)
    ).toBeInTheDocument();
    expect(
      within(dialog).queryByText(/XenonStack/i)
    ).not.toBeInTheDocument();
    expect(
      within(dialog).getByText(/COER University/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: /Developer profile overview/i })
    ).not.toBeInTheDocument();
  });

  test('navigates to dedicated project detail page and supports project pagination', () => {
    renderWithRoute('/projects/helpdesk');

    expect(
      screen.getByRole('heading', {
        name: 'Helpdesk – Support Ticket Management System',
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Project Overview')).toBeInTheDocument();
    expect(screen.getByText('Key Features')).toBeInTheDocument();
    expect(screen.getByText('Technology Stack')).toBeInTheDocument();
    expect(screen.getByText('Technical Implementation')).toBeInTheDocument();
    expect(screen.getByText(/Challenges & Solutions/i)).toBeInTheDocument();
    expect(screen.getByText('Supertest')).toBeInTheDocument();

    const liveDemoLink = screen.getByRole('link', { name: /Live Demo/i });
    expect(liveDemoLink).toHaveAttribute(
      'href',
      'https://support-ticket-management-system-hazel.vercel.app'
    );

    // Individual project GitHub repo links should not be rendered inside the project detail view
    const mainEl = screen.getByRole('main');
    expect(
      within(mainEl).queryByRole('link', { name: /GitHub/i })
    ).not.toBeInTheDocument();
    screen
      .getAllByRole('link', { name: /^GitHub$/i })
      .forEach((link) =>
        expect(link).toHaveAttribute('href', 'https://github.com/Vishal-Saini-2001')
      );

    fireEvent.click(screen.getByRole('link', { name: /Next Project/i }));
    expect(
      screen.getByRole('heading', { name: 'AI Agents Arena' })
    ).toBeInTheDocument();
  });

  test('all 7 project routes resolve cleanly and render Live Demo links', () => {
    const routes = [
      {
        path: '/projects/helpdesk',
        title: 'Helpdesk – Support Ticket Management System',
        url: 'https://support-ticket-management-system-hazel.vercel.app',
      },
      {
        path: '/projects/ai-agents-arena',
        title: 'AI Agents Arena',
        url: 'https://aiagentsarena.com/',
      },
      {
        path: '/projects/random-canada-number-generator',
        title: 'Random Canada Number Generator',
        url: 'https://randomcanadanumber.com/',
      },
      {
        path: '/projects/share-incentive-calculator',
        title: 'Share Incentive Plan Calculator',
        url: 'https://shareincentivecalculator.com/',
      },
      {
        path: '/projects/ads-detailing-studio',
        title: 'ADS Detailing Studio',
        url: 'https://adsdetailingstudio.com/',
      },
      {
        path: '/projects/yamuna-holidays',
        title: 'Yamuna Holidays',
        url: 'https://yamunaholidays.com/',
      },
      {
        path: '/projects/alpha-assessment',
        title: 'Atlas Contacts — Relationship & Pipeline Workspace',
        url: 'https://alpha-assesment.vercel.app/',
      },
    ];

    routes.forEach(({ path, title, url }) => {
      const { unmount } = renderWithRoute(path);
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Live Demo/i })).toHaveAttribute(
        'href',
        url
      );
      unmount();
    });
  });
});
