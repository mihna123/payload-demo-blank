import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'

import config from '@/payload.config'
import './styles.css'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })
  const pages = await payload.find({
    collection: 'pages',
    sort: 'createdAt',
  })

  return (
    <div className="home">
      <div className="content">
        {!user && <h1>Welcome to your new project.</h1>}
        {user && <h1>Welcome back, {user.email}</h1>}
        <div>
          <a href={payloadConfig.routes.admin} rel="noopener noreferrer" target="_blank">
            Go to admin panel
          </a>{' '}
          <a href="https://payloadcms.com/docs" rel="noopener noreferrer" target="_blank">
            Documentation
          </a>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
        {pages &&
          pages.docs.length > 0 &&
          pages.docs.map((page) => (
            <a key={page.id} href={`/pages/${page.id}`}>
              {page.title ?? ''}
            </a>
          ))}
      </div>
    </div>
  )
}
