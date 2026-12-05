/**
 * Kit UI fragment (public/assets/ui/checklist/fragment.html) rewritten to DevLabs' subject.
 * The kit's own sample text must never reach the page, so every rewrite throws when its sample
 * text is not found: a kit update that changes the fragment fails loudly instead of showing sample words.
 */
import checklistRaw from '../../../public/assets/ui/checklist/fragment.html?raw'

import { m } from '#/paraglide/messages'

const escapeHtml = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function rewrite(raw: string, pairs: ReadonlyArray<readonly [string, string]>): string {
  let out = raw
  for (const [from, to] of pairs) {
    const needle = `>${from}<`
    if (!out.includes(needle)) throw new Error(`kit fragment: sample text "${from}" not found`)
    out = out.replaceAll(needle, `>${escapeHtml(to)}<`)
  }
  return out
}

export function checklistFragment(): string {
  return rewrite(checklistRaw, [
    ['Launch checklist', m.ui_check_title()],
    ['Connect your domain', m.ui_check_1()],
    ['Import 1,200 contacts', m.ui_check_2()],
    ['Write the welcome email', m.ui_check_3()],
    ['Send a test to yourself', m.ui_check_4()],
    ['Schedule for Monday 9:00', m.ui_check_5()],
  ])
}
