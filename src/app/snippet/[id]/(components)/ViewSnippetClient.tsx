'use client'
import { deleteSnippet } from '@/app/actions'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const ViewSnippetClient = ({ snippet, params }: {
    snippet: {
        id: number;
        title: string;
        code: string;
    },
    params: { id: string }

}) => {
    const handleDelete = async () => {
        try {
            await deleteSnippet(snippet.id)
        } catch (err) {
            console.error(err)
        }
    }
    return (
        <div className='flex w-full justify-between  bg-cyan-900 border-4 p-4 flex-col gap-3'>
            <div className='flex justify-between items-center'>
                <h1 className='font-bold text-white' >{snippet?.title}</h1>
                <div className='flex gap-2 items-center'>
                    <Link href={`/snippet/${params?.id}/edit`}><Button>Edit</Button></Link>
                    <Button onClick={handleDelete}>Delete</Button>
                </div>
            </div>

            <pre className='p-3 bg-gray-200 rounded border-gray-500'>
                <code>{snippet.code}</code>
            </pre>
        </div>
    )
}

export default ViewSnippetClient
