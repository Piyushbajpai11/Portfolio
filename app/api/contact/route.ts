import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, inquiryType, message } = body

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // TODO: Integrate with email service (Resend, Nodemailer, etc.)
    // For now, just log the submission
    console.log('Contact form submission:', {
      name,
      email,
      inquiryType,
      message,
      timestamp: new Date().toISOString(),
    })

    // In production, you would send an email here
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'contact@yourdomain.com',
    //   to: 'bajpaipiyush791@gmail.com',
    //   subject: `New Contact: ${inquiryType}`,
    //   html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Type: ${inquiryType}</p><p>Message: ${message}</p>`,
    // })

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}

