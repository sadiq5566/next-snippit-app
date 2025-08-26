'use client'
import React, { useEffect, useState } from 'react'
import { Editor } from '@monaco-editor/react'
import { getSnippetById, updateSnippet } from '@/app/actions'
import { SnippetPageProps } from '../page'
import { Button } from '@/components/ui/button'

export default function EditPageClient({ params }: SnippetPageProps) {
    const id = Number(params.id)
    const [snippet, setSnippet] = useState<{ title: string; code: string } | null>(null)
    const [code, setCode] = useState('')

    useEffect(() => {
        async function fetchSnippet() {
            const data = await getSnippetById(id)
            setSnippet(data)
        }
        fetchSnippet()
    }, [id])

    // Update code state when snippet loads
    useEffect(() => {
        if (snippet) setCode(snippet.code)
    }, [snippet])

    if (!snippet) return <div>Loading...</div>

    const updateSnippetFunc = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()  // prevent default form submit
        if (!code) return
        await updateSnippet(id, code)
        console.log('Updated code:', code)
    }

    return (
        <form onSubmit={updateSnippetFunc}>
            <div className='flex flex-col gap-4 w-full'>
                <h1>Title</h1>
                <h2>{snippet.title}</h2>

                <h1>Code</h1>
                <Editor
                    height='40vh'
                    defaultLanguage='javascript'
                    value={code}
                    onChange={(value) => setCode(value || '')}
                />

                <Button type='submit'>Save</Button>
            </div>
        </form>
    )
}
