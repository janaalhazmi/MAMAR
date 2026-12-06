import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom'
import ForgotPasswordPage from '../pages/Weblogin/ForgotPasswordPage'

const m = vi.hoisted(() => ({ turnstileOn: false, requestPasswordReset: vi.fn(), resetPassword: vi.fn() }))
vi.mock('../services/turnstile', () => ({
  get turnstileOn() { return m.turnstileOn },
}))
vi.mock('../services/api', () => ({
  requestPasswordReset: (...a) => m.requestPasswordReset(...a),
  resetPassword: (...a) => m.resetPassword(...a),
}))
vi.mock('../components/HeaderWeblogin', () => ({ default: () => null }))
vi.mock('../components/Turnstile', async () => {
  const React = await import('react')
  return {
    default: ({ onToken, resetKey }) =>
      React.createElement('div', null,
        React.createElement('button', { type: 'button', onClick: () => onToken('cap-token') }, 'give-captcha'),
        React.createElement('span', null, `reset-${resetKey}`)),
  }
})

const STRONG = 'NewPass123!'

function LoginStub() {
  const { state } = useLocation()
  return <div>login page {state?.message}</div>
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/forgot-password']}>
      <Routes>
        <Route path="/login" element={<LoginStub />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

const change = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } })
const click = async (text) => { await act(async () => { fireEvent.click(screen.getByText(text)) }) }

async function goToResetStep(email = '  Sara@Example.com ') {
  renderPage()
  change('Email', email)
  await click('Send passcode →')
}

function fillReset({ passcode = '123456', password = STRONG, confirm = STRONG } = {}) {
  change('Passcode', passcode)
  change('New password', password)
  change('Confirm new password', confirm)
}

beforeEach(() => {
  m.turnstileOn = false
  m.requestPasswordReset.mockReset().mockResolvedValue({ message: 'ok' })
  m.resetPassword.mockReset().mockResolvedValue({ message: 'Password reset successfully' })
})
afterEach(() => { vi.useRealTimers() })

describe('ForgotPasswordPage - step 1: email', () => {
  it('refuses an email that is not valid', async () => {
    renderPage()
    change('Email', 'not-an-email')
    await click('Send passcode →')
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a valid email address.')
    expect(m.requestPasswordReset).not.toHaveBeenCalled()
  })

  it('sends the cleaned email and opens the reset step', async () => {
    await goToResetStep()
    expect(m.requestPasswordReset).toHaveBeenCalledWith('sara@example.com')
    expect(screen.getByText('sara@example.com')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('6-digit passcode')
    expect(screen.getByText('Resend passcode in 60s')).toBeDisabled()
  })

  it('shows the server error and stays on the email step', async () => {
    m.requestPasswordReset.mockRejectedValue(new Error('The verification email could not be sent. Please try again.'))
    renderPage()
    change('Email', 'sara@example.com')
    await click('Send passcode →')
    expect(screen.getByRole('alert')).toHaveTextContent('could not be sent')
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })
})

describe('ForgotPasswordPage - step 2: passcode and new password', () => {
  it('keeps only digits in the passcode', async () => {
    await goToResetStep()
    change('Passcode', '12a3-4567')
    expect(screen.getByLabelText('Passcode')).toHaveValue('123456')
  })

  it('needs a 6-digit passcode', async () => {
    await goToResetStep()
    fillReset({ passcode: '123' })
    await click('Set new password →')
    expect(screen.getByRole('alert')).toHaveTextContent('6-digit passcode')
    expect(m.resetPassword).not.toHaveBeenCalled()
  })

  it('needs a strong password', async () => {
    await goToResetStep()
    fillReset({ password: 'weak', confirm: 'weak' })
    await click('Set new password →')
    expect(screen.getByRole('alert')).toHaveTextContent('at least 8 characters')
    expect(m.resetPassword).not.toHaveBeenCalled()
  })

  it('needs the two passwords to match', async () => {
    await goToResetStep()
    fillReset({ confirm: 'OtherPass123!' })
    await click('Set new password →')
    expect(screen.getByRole('alert')).toHaveTextContent('do not match')
    expect(m.resetPassword).not.toHaveBeenCalled()
  })

  it('needs the robot check when Turnstile is on', async () => {
    m.turnstileOn = true
    await goToResetStep()
    fillReset()
    await click('Set new password →')
    expect(screen.getByRole('alert')).toHaveTextContent('not a robot')
    await click('give-captcha')
    await click('Set new password →')
    expect(m.resetPassword).toHaveBeenCalledWith('sara@example.com', '123456', STRONG, 'cap-token')
  })

  it('resets the password and goes to login with a message', async () => {
    await goToResetStep()
    fillReset()
    await click('Set new password →')
    expect(m.resetPassword).toHaveBeenCalledWith('sara@example.com', '123456', STRONG, '')
    expect(screen.getByText(/login page Your password was changed/)).toBeInTheDocument()
  })

  it('shows a wrong passcode error and asks for a new robot token', async () => {
    m.resetPassword.mockRejectedValue(new Error('Passcode is wrong'))
    await goToResetStep()
    fillReset()
    expect(screen.getByText('reset-0')).toBeInTheDocument()
    await click('Set new password →')
    expect(screen.getByRole('alert')).toHaveTextContent('Passcode is wrong')
    expect(screen.getByText('reset-1')).toBeInTheDocument()
  })

  it('can resend the passcode after 60 seconds', async () => {
    vi.useFakeTimers()
    await goToResetStep()
    for (let i = 0; i < 60; i += 1) {
      await act(async () => { vi.advanceTimersByTime(1000) })
    }
    expect(screen.getByText('Resend passcode')).toBeEnabled()
    await click('Resend passcode')
    expect(m.requestPasswordReset).toHaveBeenCalledTimes(2)
  })

  it('goes back to the email step with another email', async () => {
    await goToResetStep()
    await click('Use another email')
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })
})
