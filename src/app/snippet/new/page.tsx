
'use client'
import React, { useActionState } from 'react'
import { Input } from "@/components/ui/input"
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { createSnippet } from '../../actions' // 👈 import server action

const CreateSnippetPage = () => {
    const [formState, formAction, isPending] = useActionState(createSnippet, { message: '' })
    console.log('formState', formState)
    console.log('isPending', isPending)
    return (
        <form action={formAction}>
            <div>
                <h1>Title</h1>
                <Input type='text' name='title' id='title' />
            </div>
            <div>
                <h1>Code</h1>
                <Textarea name='code' id='code' />
            </div>
            {formState.message && <h1 className='bg-red-500 font-bold'>{formState.message} </h1>}
            {isPending ? <p>Loading....</p> : <Button type='submit' className='mt-8 '>New</Button>}
        </form>
    )
}

export default CreateSnippetPage
