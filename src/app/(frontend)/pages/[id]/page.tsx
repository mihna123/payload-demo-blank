import config from '@payload-config'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { getPayload } from 'payload'

export default async function PagesPage({ params }: { params: { id: string } }) {
  const { id } = params
  const payload = await getPayload({ config: await config })
  const page = await payload.findByID({ collection: 'pages', id })
  return (
    <>
      <h1>{page.title ?? ''}</h1>
      <p>Page content:</p>
      {page.content && <RichText data={page.content} />}
    </>
  )
}
