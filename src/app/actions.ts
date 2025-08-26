// app/actions.ts
'use server'

import { PrismaClient } from '@/generated/prisma'
import { redirect } from 'next/navigation'

const prisma = new PrismaClient()

export async function createSnippet(prevState:{message : string} ,formData: FormData) {
  const title = formData.get('title') as string
  const code = formData.get('code') as string
if(!title){
      return {message : 'title is required'}

}
if(!code){
      return {message : 'code is required'}

}
const snippet =  await prisma.snippet.create({
    data: { title, code },
  })
  console.log('created snippet',snippet)
  redirect('/')
//   return {message : 'success'}
}


export async function getAllSnippets() {

    const snippets = await prisma.snippet.findMany()
        console.log('snippets',snippets)
    
        return snippets
}

export async function getSnippetById(id: number) {
  const snippet = await prisma.snippet.findUnique({
    where: { id }, // ID ke basis pe fetch
  })

  if (!snippet) {
    throw new Error(`Snippet with id ${id} not found`)
  }

  console.log('snippet by id', snippet)
  return snippet
}


export async function updateSnippet(id: number,  code: string) {
    console.log('id is', id)
    console.log('code is', code)
  // Check if snippet exists
  const existing = await prisma.snippet.findUnique({
    where: { id }
  })

  if (!existing) {
    throw new Error(`Snippet with id ${id} not found`)
  }

  // Update snippet
  const updated = await prisma.snippet.update({
    where: { id },
    data: {  code }
  })

  console.log('Updated snippet:', updated)
  redirect('/')

}


export async function deleteSnippet(id: number) {
  // Check if snippet exists
 
  // Delete snippet
  const deleted = await prisma.snippet.delete({
    where: { id }
  })

  console.log('Deleted snippet:', deleted)

  // Optional: redirect after deletion
  redirect('/')  

  return deleted
}