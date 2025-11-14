import { NextRequest, NextResponse } from 'next/server'
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // If SendGrid API key is not set, return success for demo purposes
    if (!process.env.SENDGRID_API_KEY) {
      console.log('SendGrid API key not set. Email would be sent:', {
        to: process.env.NEXT_PUBLIC_EMAIL || '{{EMAIL}}',
        from: email,
        subject: `Portfolio Contact: ${name}`,
        text: message,
      })
      return NextResponse.json(
        { message: 'Email sent successfully (demo mode)' },
        { status: 200 }
      )
    }

    const msg = {
      to: process.env.NEXT_PUBLIC_EMAIL || '{{EMAIL}}',
      from: 'noreply@yourdomain.com', // Replace with your verified sender
      subject: `Portfolio Contact: ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
      html: `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2>New Contact Form Submission</h2>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
  <h3>Message:</h3>
  <p style="white-space: pre-wrap;">${message}</p>
</div>
      `,
    }

    await sgMail.send(msg)

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
