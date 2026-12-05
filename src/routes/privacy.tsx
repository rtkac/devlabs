import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '#/components/site/LegalPage'
import { address, company } from '#/config/company'
import { m } from '#/paraglide/messages'

export const Route = createFileRoute('/privacy')({
  head: () => ({
    meta: [
      { title: m.privacy_title() },
      { name: 'description', content: m.privacy_meta_description() },
      { property: 'og:title', content: m.privacy_title() },
      { property: 'og:description', content: m.privacy_meta_description() },
    ],
  }),
  component: Privacy,
})

function Privacy() {
  const email = company.email
  return (
    <LegalPage
      title={m.privacy_h1()}
      lead={m.privacy_lead()}
      sections={[
        {
          title: m.privacy_s1_title(),
          paras: [
            m.privacy_s1_p1({
              name: company.name,
              ico: company.ico,
              address,
              email,
              phone: company.phone,
            }),
            m.company_registry(company.registry),
          ],
        },
        {
          title: m.privacy_s2_title(),
          paras: [m.privacy_s2_p1()],
          list: [m.privacy_s2_li1(), m.privacy_s2_li2(), m.privacy_s2_li3()],
        },
        { title: m.privacy_s3_title(), paras: [m.privacy_s3_p1()] },
        { title: m.privacy_s4_title(), paras: [m.privacy_s4_p1()] },
        { title: m.privacy_s5_title(), paras: [m.privacy_s5_p1()] },
        { title: m.privacy_s6_title(), paras: [m.privacy_s6_p1()] },
        { title: m.privacy_s7_title(), paras: [m.privacy_s7_p1()] },
        { title: m.privacy_need_title(), paras: [m.privacy_need_p1()] },
        { title: m.privacy_s8_title(), paras: [m.privacy_s8_p1({ email, address })] },
      ]}
    />
  )
}
