// @vitest-environment jsdom

import type { ReactNode } from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Certifications } from '../src/sections/Certifications'
import { certifications, trainings } from '../src/data/profile'

vi.mock('../src/components/Reveal', () => ({
  Reveal: ({ children, className }: { children: ReactNode; className?: string }) => <div className={className}>{children}</div>,
}))

afterEach(cleanup)
const oracle = () => certifications.find(entry => entry.id === 'oci-architect-associate-2026')!
const oracleCard = () => within(screen.getByRole('heading', { name: oracle().name }).closest('.profile-cert-card') as HTMLElement)

describe('certification evidence', () => {
  it('displays the award date separately from the Oracle edition', () => {
    render(<Certifications locale="fr" />)
    const card = oracleCard()
    expect(card.getByText('Certification renseignée')).toBeTruthy()
    expect(card.getByText('Édition').nextElementSibling?.textContent).toBe('2026')
    expect(card.getByText('Obtention').nextElementSibling?.textContent).toBe('2026-09-03')
    expect(card.queryByRole('link', { name: 'Vérifier la certification' })).toBeNull()
    expect(card.getByText('Vérification non renseignée')).toBeTruthy()
  })

  it('shows the supplied badge and links to the actual named certificate', () => {
    render(<Certifications locale="fr" />)
    const card = oracleCard()
    const image = card.getByRole('img', { name: 'Badge ' + oracle().name })
    expect(image.getAttribute('src')).toBe(import.meta.env.BASE_URL + 'assets/oracle-oci-architect-associate-2026.jpg')
    expect(image.getAttribute('width')).toBe('560')
    expect(image.parentElement?.className).toBe('profile-cert-badge-art')
    const evidence = card.getByRole('link', { name: 'Voir le justificatif' })
    expect(evidence.getAttribute('href')).toBe(import.meta.env.BASE_URL + oracle().evidenceUrl!.slice(1))
    expect(evidence.getAttribute('rel')).toContain('noopener')
  })

  it('links the four selected Coursera credentials and separates training awaiting evidence', () => {
    const { rerender } = render(<Certifications locale="fr" />)
    const courses = certifications.filter(entry => entry.issuer.includes('Coursera'))
    expect(courses).toHaveLength(4)
    for (const course of courses) {
      const card = within(screen.getByRole('heading', { name: course.name }).closest('.profile-cert-card') as HTMLElement)
      expect(card.getByRole('link', { name: 'Vérifier la certification' }).getAttribute('href')).toBe(course.verificationUrl)
    }
    expect(screen.getByRole('heading', { name: 'Formations mentionnées dans mon CV' })).toBeTruthy()
    for (const training of trainings) expect(screen.getByText(training.note.fr)).toBeTruthy()
    rerender(<Certifications locale="en" />)
    expect(oracleCard().getByText('Certification listed')).toBeTruthy()
    expect(oracleCard().getByRole('link', { name: 'View supporting document' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Training listed in my CV' })).toBeTruthy()
    for (const training of trainings) expect(screen.getByText(training.note.en)).toBeTruthy()
  })

  it('only offers verification links for valid URLs', () => {
    const original = oracle().verificationUrl
    try {
      oracle().verificationUrl = 'javascript:alert(1)'
      const { rerender } = render(<Certifications locale="en" />)
      expect(oracleCard().queryByRole('link', { name: 'Verify certification' })).toBeNull()
      oracle().verificationUrl = 'https://example.com/verify/credential'
      rerender(<Certifications locale="en" />)
      expect(oracleCard().getByRole('link', { name: 'Verify certification' }).getAttribute('href')).toBe(oracle().verificationUrl)
    } finally {
      oracle().verificationUrl = original
    }
  })

  it('preserves the empty state when no credentials are configured', () => {
    const configured = certifications.splice(0)
    try {
      render(<Certifications locale="fr" />)
      expect(screen.getByText('Certifications à renseigner')).toBeTruthy()
      expect(screen.queryByRole('link', { name: 'Voir le justificatif' })).toBeNull()
      expect(screen.getByRole('heading', { name: 'Formations mentionnées dans mon CV' })).toBeTruthy()
    } finally {
      certifications.push(...configured)
    }
  })
})
