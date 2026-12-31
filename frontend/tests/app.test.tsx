import { expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from '../src/App'
import { api } from '../src/services/api'
vi.mock('../src/components/Hero',()=>({default:()=>null}))
vi.mock('../src/components/Journey',()=>({default:()=>null}))
it('exposes a useful skeleton during the initial API request',()=>{
  vi.spyOn(api,'story').mockReturnValue(new Promise(()=>{}))
  render(<QueryClientProvider client={new QueryClient()}><App/></QueryClientProvider>)
  expect(screen.getByRole('main')).toHaveAttribute('aria-busy','true')
  expect(screen.getByText(/A sleeping backend may take a moment/)).toBeInTheDocument()
})
it('shows an actionable initial backend error',async()=>{
  vi.spyOn(api,'story').mockRejectedValue(new Error('Please start the backend'))
  render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retryDelay:0}}})}><App/></QueryClientProvider>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Please start the backend')
  expect(screen.getByRole('button',{name:'Try again'})).toBeInTheDocument()
})
