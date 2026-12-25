import fs from 'node:fs'
import path from 'node:path'
import { NextResponse } from 'next/server'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function cleanEnv(value?: string): string {
  return (value || '').trim().replace(/^["']|["']$/g, '')
}

function readLocalFallbackEnv(key: string): string {
  const candidates = [
    path.resolve(process.cwd(), '.env.local'),
    path.resolve(process.cwd(), '../../.env.local'),
  ]
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue
    for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
      const trimmed = rawLine.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eqIdx = trimmed.indexOf('=')
      if (eqIdx <= 0) continue
      if (trimmed.slice(0, eqIdx).trim() === key) {
        return cleanEnv(trimmed.slice(eqIdx + 1))
      }
    }
  }
  return ''
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : ''
    const message = typeof body?.message === 'string' ? body.message.trim() : ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 },
      )
    }

    console.log('[Contact API] Received contact submission:')
    console.log(`- From: ${name} <${email}>`)
    console.log(`- Subject: ${subject || 'No Subject'}`)
    console.log(`- Message: ${message}`)

    const resendApiKey =
      cleanEnv(process.env.RESEND_API_KEY) ||
      readLocalFallbackEnv('RESEND_API_KEY')
    const targetEmail =
      cleanEnv(process.env.CONTACT_RECEIVER_EMAIL) ||
      readLocalFallbackEnv('CONTACT_RECEIVER_EMAIL') ||
      'jenish.coderkube@gmail.com'
    const fromEmail =
      cleanEnv(process.env.CONTACT_FROM_EMAIL) ||
      readLocalFallbackEnv('CONTACT_FROM_EMAIL') ||
      'VibeUIJS Contact <onboarding@resend.dev>'

    if (!resendApiKey || resendApiKey === 'your_resend_api_key') {
      console.error(
        '[Contact API] Missing RESEND_API_KEY environment variable.',
      )
      return NextResponse.json(
        {
          error:
            'Email delivery service is not configured yet. Please email support@vibeuijs.com directly.',
        },
        { status: 503 },
      )
    }

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [targetEmail],
          replyTo: email,
          subject: `[VibeUIJS Contact] ${subject || 'New Inquiry'}`,
          html: `
              <div style="font-family: sans-serif; padding: 20px; color: #333;">
                <h2>New Contact Message from VibeUIJS</h2>
                <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                <p><strong>Reply-To Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
                <p><strong>Subject:</strong> ${escapeHtml(subject || 'N/A')}</p>
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
                <p><strong>Message:</strong></p>
                <p style="white-space: pre-wrap; background: #f9f9f9; padding: 15px; border-radius: 8px;">${escapeHtml(message)}</p>
              </div>
            `,
        }),
      })

      const resData = await res.json()

      if (!res.ok) {
        console.error('[Contact API] Resend error response:', resData)
        return NextResponse.json(
          {
            error:
              'Email delivery service is currently misconfigured. Please reach out directly at support@vibeuijs.com.',
          },
          { status: 502 },
        )
      }

      console.log(
        '[Contact API] Resend email delivered successfully:',
        resData,
      )
    } catch (emailErr: unknown) {
      console.error('[Contact API] Resend request exception:', emailErr)
      return NextResponse.json(
        {
          error:
            emailErr instanceof Error
              ? emailErr.message
              : 'Network error while contacting email service.',
        },
        { status: 500 },
      )
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Message delivered successfully.',
      },
      { status: 200 },
    )
  } catch (error) {
    console.error('[Contact API] Internal Error:', error)
    return NextResponse.json(
      { error: 'Internal server error processing contact submission.' },
      { status: 500 },
    )
  }
}
