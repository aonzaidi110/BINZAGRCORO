import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const applicationSchema = z.object({
  jobId: z.string(),
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  coverLetter: z.string().optional(),
  portfolioUrl: z.string().url().optional().or(z.literal('')),
  linkedinUrl: z.string().url().optional().or(z.literal('')),
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const data = {
      jobId: formData.get('jobId') as string,
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      coverLetter: formData.get('coverLetter') as string,
      portfolioUrl: formData.get('portfolioUrl') as string,
      linkedinUrl: formData.get('linkedinUrl') as string,
    };

    const resume = formData.get('resume') as File | null;

    // Validate text fields
    const validatedData = applicationSchema.parse(data);

    // Validate resume
    if (!resume) {
      return NextResponse.json(
        { success: false, message: 'Resume is required' },
        { status: 400 }
      );
    }

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedTypes.includes(resume.type)) {
      return NextResponse.json(
        { success: false, message: 'Resume must be PDF, DOC, or DOCX' },
        { status: 400 }
      );
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (resume.size > maxSize) {
      return NextResponse.json(
        { success: false, message: 'Resume must be less than 5MB' },
        { status: 400 }
      );
    }

    // In production, you would:
    // 1. Upload resume to S3/Cloudinary
    // 2. Store application in database
    // 3. Send notification to HR
    // 4. Send confirmation email to applicant

    console.log('Job application submission:', {
      ...validatedData,
      resumeName: resume.name,
      resumeSize: resume.size,
    });

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json(
      {
        success: true,
        message: 'Your application has been submitted successfully. We will review it and get back to you.',
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      );
    }

    console.error('Application submission error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
