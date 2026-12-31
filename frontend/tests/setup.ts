import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
afterEach(() => { cleanup(); vi.restoreAllMocks() })
const matchMedia = (query: string) => ({ matches: query.includes('(prefers-reduced-motion: reduce)'), media: query, onchange: null, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn() })
Object.defineProperty(window, 'matchMedia', { writable: true, value: vi.fn(matchMedia) })
beforeEach(() => { vi.mocked(window.matchMedia).mockImplementation(matchMedia) })

class Observer { observe() {} unobserve() {} disconnect() {} }
vi.stubGlobal('IntersectionObserver', Observer)
vi.stubGlobal('ResizeObserver', Observer)
Object.defineProperty(HTMLDialogElement.prototype,'showModal',{ configurable:true, value: function(){this.setAttribute('open','')} })
Object.defineProperty(HTMLDialogElement.prototype,'close',{ configurable:true, value: function(){this.removeAttribute('open')} })
