import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        console.log('--- Google Sheets API Started ---');

        const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
        const secretToken = process.env.GOOGLE_SHEET_SECRET;

        console.log('Script URL exists:', !!scriptUrl);
        console.log('Secret token exists:', !!secretToken);

        if (!scriptUrl || !secretToken) {
            throw new Error('Missing GOOGLE_SCRIPT_URL or GOOGLE_SHEET_SECRET');
        }

        const formData = await request.json();

        console.log('Received form data:', formData);

        const response = await fetch(scriptUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                token: secretToken,
                fullName: formData.fullName,
                phoneNumber: formData.phoneNumber,
                email: formData.email,
                subject: formData.subject,
                message: formData.message,
            }),
            redirect: 'follow',
            cache: 'no-store',
        });

        const responseText = await response.text();

        console.log('Google response status:', response.status);
        console.log('Google response body:', responseText);

        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            throw new Error(
                `Google returned invalid JSON: ${responseText.substring(0, 500)}`
            );
        }

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Google Apps Script submission failed'
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Form submitted successfully.',
        });

    } catch (error) {
        console.error('GOOGLE SHEETS ERROR:', error);

        return NextResponse.json(
            {
                success: false,
                message: error instanceof Error
                    ? error.message
                    : 'Unknown server error',
            },
            { status: 500 }
        );
    }
}