import { getSnippetById } from '@/app/actions'

import React from 'react'
import ViewSnippetClient from './(components)/ViewSnippetClient'

export interface SnippetPageProps {
    params: { id: string }
}

const ViewSnippet = async ({ params }: SnippetPageProps) => {
    const snippetId = await Number(params.id)

    const snippet = await getSnippetById(snippetId)
    console.log('check single snippet', snippet)



    if (!snippet) return <h1>Snippet not found</h1>
    return (
        <ViewSnippetClient snippet={snippet} params={params} />
    )
}

export default ViewSnippet
