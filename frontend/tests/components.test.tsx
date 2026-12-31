import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactElement } from 'react'
import type { Story } from '../src/types'
import fixture from './fixtures/story.json'
import DataQuality from '../src/components/DataQuality'
import Filings from '../src/components/Filings'
import Navigation from '../src/components/Navigation'
import Financials from '../src/components/Financials'
import RecordDialog from '../src/components/RecordDialog'
import { api } from '../src/services/api'
const story = fixture as Story
vi.mock('recharts', async importOriginal => { const actual = await importOriginal<typeof import('recharts')>(); return {...actual, ResponsiveContainer: () => <div data-testid="chart-container"/>} })
function wrap(ui: ReactElement) { return render(<QueryClientProvider client={new QueryClient({ defaultOptions:{queries:{retry:false}} })}>{ui}</QueryClientProvider>) }

describe('evidence and financial interactions', () => {
  it('expands a quality issue and links to its original record', async () => {
    const user = userEvent.setup(), onSource = vi.fn()
    render(<DataQuality story={story} onSource={onSource}/>)
    const summary = screen.getByRole('heading',{name:'duplicate'}).closest('summary')!
    await user.click(summary)
    expect(summary.closest('details')).toHaveAttribute('open')
    await user.click(within(summary.closest('details')!).getByRole('button',{name:'Compare original & processed'}))
    expect(onSource).toHaveBeenCalledWith('record-000008')
  })
  it('offers exact tables and filters financial years without filling gaps', async () => {
    const user = userEvent.setup()
    render(<Financials story={story} onSource={vi.fn()}/>)
    await user.click(screen.getByRole('button',{name:'Table',exact:true}))
    expect(screen.getByRole('table')).toHaveTextContent('₹11,24,60,000')
    fireEvent.change(screen.getByLabelText('From financial year'),{target:{value:'2020-21'}})
    fireEvent.change(screen.getByLabelText('To financial year'),{target:{value:'2021-22'}})
    const rows=screen.getAllByRole('row')
    expect(rows).toHaveLength(3)
    expect(rows[1]).toHaveTextContent('Not available')
    expect(rows[2]).toHaveTextContent('₹4,12,90,000')
    expect(rows[2]).toHaveTextContent('Not available')
  })
  it('handles an inverted financial range', () => {
    render(<Financials story={story} onSource={vi.fn()}/>)
    fireEvent.change(screen.getByLabelText('From financial year'),{target:{value:'2024-25'}})
    fireEvent.change(screen.getByLabelText('To financial year'),{target:{value:'2016-17'}})
    expect(screen.getByText(/No years in this range/)).toBeInTheDocument()
  })
  it('supports keyboard-accessible mobile navigation', async () => {
    const user=userEvent.setup()
    render(<Navigation/>)
    await user.click(screen.getByRole('button',{name:'Open navigation'}))
    expect(screen.getByRole('button',{name:'Close navigation'})).toHaveAttribute('aria-expanded','true')
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button',{name:'Open navigation'})).toHaveFocus()
  })
})

describe('filing explorer and source inspector', () => {
  it('sends search/filter requests, shows no results, and clears filters', async () => {
    const spy=vi.spyOn(api,'filings').mockImplementation(async params => ({items:[],total:0,page:Number(params.get('page')),page_size:6}))
    wrap(<Filings story={story} onSource={vi.fn()}/>)
    const user=userEvent.setup()
    await user.type(screen.getByRole('textbox',{name:'Search filings'}),'S1081')
    await waitFor(() => expect(spy.mock.calls.at(-1)?.[0].get('search')).toBe('S1081'))
    await user.selectOptions(screen.getByLabelText('Filter validation status'),'duplicate')
    await waitFor(() => expect(spy.mock.calls.at(-1)?.[0].get('status')).toBe('duplicate'))
    expect(screen.getByText('No filings match this view.')).toBeInTheDocument()
    await user.click(screen.getByRole('button',{name:'Clear all filters'}))
    expect(screen.getByRole('textbox',{name:'Search filings'})).toHaveValue('')
    expect(screen.getByLabelText('Filter validation status')).toHaveValue('')
  })
  it('shows an error and retries the filing API', async () => {
    const spy=vi.spyOn(api,'filings').mockRejectedValueOnce(new Error('Backend unavailable')).mockResolvedValue({items:[],total:0,page:1,page_size:6})
    wrap(<Filings story={story} onSource={vi.fn()}/>)
    expect(await screen.findByRole('alert')).toHaveTextContent('Backend unavailable')
    await userEvent.click(screen.getByRole('button',{name:'Try again'}))
    expect(await screen.findByText('No filings match this view.')).toBeInTheDocument()
    expect(spy).toHaveBeenCalledTimes(2)
  })
  it('keeps original and normalized filing values visible in the modal', async () => {
    vi.spyOn(api,'filing').mockResolvedValue({record_id:'record-000007',source_index:6,original:{id:'S1081',form:'Accounts',filed:'29/10/2019'},normalized:{id:'S1081',form:'Accounts',filed:'2019-10-29',financial_year:'2018-19',revenue_inr:'21470000',profit_inr:'1820000'},validation_status:'accepted',financial_eligible:true,issues:[]})
    const close=vi.fn()
    wrap(<RecordDialog id="record-000007" onClose={close}/>)
    expect(await screen.findByRole('heading',{name:'S1081'})).toBeInTheDocument()
    expect(screen.getByText('"29/10/2019"')).toBeInTheDocument()
    expect(screen.getByText(/"filed": "2019-10-29"/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button',{name:'Close record details'}))
    expect(close).toHaveBeenCalledOnce()
  })
})
