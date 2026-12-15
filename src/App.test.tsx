import { beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { NAV_ITEMS } from './config/navigation'

describe('Aurora Learn — Phase 01 UI Suite', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/')
  })
  it('starts with an empty content library and zero hardcoded Grade 6/7 content', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Home Dashboard' })).toBeTruthy()
    expect(screen.getByText(/Your subject library is empty/i)).toBeTruthy()
    expect(screen.getByText(/0 subjects · 0 files/i)).toBeTruthy()
    expect(document.body.textContent).not.toMatch(/Grade\s*6|Grade\s*7/i)
    cleanup()
  })

  it('navigates across all 14 pages without errors', async () => {
    render(<App />)
    const nav = screen.getByLabelText('Primary studio navigation')

    for (const item of NAV_ITEMS) {
      const btn = nav.querySelectorAll('button')
      const target = Array.from(btn).find((b) =>
        b.textContent?.includes(item.label),
      )
      expect(target, `Sidebar button missing for ${item.label}`).toBeTruthy()
      fireEvent.click(target!)
      expect(
        await screen.findByRole('heading', { name: item.label }),
        `Page heading missing for ${item.label}`,
      ).toBeTruthy()
      expect(document.body.textContent).not.toMatch(/Grade\s*6|Grade\s*7/i)
    }
    cleanup()
  }, 15000)

  it('toggles Dark and Light mode, sidebar collapse, and mobile All-14 drawer', () => {
    render(<App />)
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    fireEvent.click(screen.getByLabelText('Toggle light and dark theme'))
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    fireEvent.click(screen.getByLabelText('Collapse sidebar'))
    expect(screen.getByLabelText('Expand sidebar')).toBeTruthy()

    fireEvent.click(screen.getByLabelText('Open all pages menu'))
    expect(screen.getByText('All 14 Studio Pages')).toBeTruthy()
    fireEvent.click(screen.getByLabelText('Close navigation menu'))
    cleanup()
  })

  it('supports dynamic subject creation and Content Studio draft + JSON preview', async () => {
    render(<App />)
    const nav = screen.getByLabelText('Primary studio navigation')
    const studioBtn = Array.from(nav.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Content Management Studio'),
    )!
    fireEvent.click(studioBtn)

    const draftBtn = await screen.findByText('New Blank Markdown Draft')
    fireEvent.click(draftBtn)
    expect(screen.getByDisplayValue('Untitled Study Draft')).toBeTruthy()

    // Switch to JSON Preview tab and verify dynamic schema
    const jsonTab = screen.getByRole('tab', { name: /JSON Preview/i })
    fireEvent.mouseDown(jsonTab)
    fireEvent.click(jsonTab)
    expect(await screen.findByText(/aurora\.content\.v1/i)).toBeTruthy()
    expect(document.body.textContent).toContain('untitled-draft.md')

    // Toggle Published switch
    const publishSwitch = screen.getByLabelText('Toggle published status')
    fireEvent.click(publishSwitch)
    expect(screen.getAllByText('Published').length).toBeGreaterThan(0)
    cleanup()
  })

  it('respects Reduced Motion and displays Sinhala typography in Application Settings', async () => {
    render(<App />)
    const nav = screen.getByLabelText('Primary studio navigation')
    const settingsBtn = Array.from(nav.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Application Settings'),
    )!
    fireEvent.click(settingsBtn)

    const reduceBtn = await screen.findByText('Reduce Always')
    fireEvent.click(reduceBtn)
    expect(document.documentElement.classList.contains('reduced-motion')).toBe(true)
    expect(screen.getAllByText(/Noto Sans Sinhala/i).length).toBeGreaterThan(0)
    cleanup()
  })

  it('syncs SPA URL routes and restores internal page on direct URL / refresh', () => {
    window.history.replaceState(null, '', '/classroom')
    render(<App />)
    expect(screen.getByRole('heading', { name: 'AI Classroom' })).toBeTruthy()
    expect(window.location.pathname).toBe('/classroom')
    cleanup()
  })
})
